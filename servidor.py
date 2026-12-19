#!/usr/bin/env python3
"""Servidor local de PisArte: la web y la administración del catálogo."""

import hashlib
import hmac
import json
import os
import re
import secrets
import time
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

RAIZ = Path(__file__).resolve().parent
PUBLICO = RAIZ / "public"
CATALOGO = RAIZ / "data" / "catalogo.json"
SECRETO = RAIZ / "data" / "admin-secreto.json"
CLAVE_DESARROLLO = RAIZ / "data" / "admin-desarrollo.txt"
FOTOS = RAIZ / "img" / "cargadas"
PUERTO = 4173
SESIONES = {}
INTENTOS = {}

MEDIDA_RE = re.compile(r"^(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*cm$", re.I)
PLAZOS = {10, 15, 20, 25}


def leer_json(ruta, defecto):
    if not ruta.exists():
        return defecto
    return json.loads(ruta.read_text(encoding="utf-8"))


def guardar_json(ruta, datos):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    temporal = ruta.with_suffix(".tmp")
    temporal.write_text(json.dumps(datos, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporal.replace(ruta)


def hash_clave(clave, sal):
    return hashlib.pbkdf2_hmac("sha256", clave.encode("utf-8"), sal, 120_000).hex()


def asegurar_clave():
    if SECRETO.exists():
        return
    clave = os.environ.get("PISARTE_ADMIN_CLAVE") or secrets.token_urlsafe(9)
    sal = secrets.token_bytes(16)
    guardar_json(SECRETO, {"sal": sal.hex(), "hash": hash_clave(clave, sal)})
    if not os.environ.get("PISARTE_ADMIN_CLAVE"):
        CLAVE_DESARROLLO.write_text(clave + "\n", encoding="utf-8")
        print(f"Clave de administración de desarrollo: {clave}", flush=True)
        print(f"También quedó en {CLAVE_DESARROLLO}", flush=True)


def clave_correcta(clave):
    datos = leer_json(SECRETO, {})
    if not datos.get("sal") or not datos.get("hash"):
        return False
    sal = bytes.fromhex(datos["sal"])
    return hmac.compare_digest(hash_clave(clave, sal), datos["hash"])


def numero_opcional(valor, nombre, minimo, maximo, entero=False):
    if valor in ("", None):
        return None
    try:
        numero = int(valor) if entero else float(str(valor).replace(",", "."))
    except (TypeError, ValueError):
        raise ValueError(f"{nombre} tiene que ser un número.")
    if numero < minimo or numero > maximo:
        raise ValueError(f"{nombre} tiene que estar entre {minimo} y {maximo}.")
    return numero


def medida_valida(etiqueta):
    hallazgo = MEDIDA_RE.match(str(etiqueta or "").strip())
    if not hallazgo:
        return False
    ancho = float(hallazgo.group(1).replace(",", "."))
    alto = float(hallazgo.group(2).replace(",", "."))
    lado_largo = max(ancho, alto)
    lado_corto = min(ancho, alto)
    return lado_largo <= 300 and lado_corto <= 200


def limpiar_catalogo(datos):
    alfombras = []
    vistos = set()
    for item in datos.get("alfombras") or []:
        nombre = str(item.get("nombre") or "").strip()
        if not nombre:
            raise ValueError("Cada alfombra necesita un nombre.")
        ident = str(item.get("id") or "").strip() or re.sub(r"[^a-z0-9]+", "-", nombre.lower()).strip("-")
        if not ident or ident in vistos:
            raise ValueError("Hay un nombre repetido o vacío.")
        vistos.add(ident)
        fotos = []
        for foto in item.get("fotos") or []:
            ruta = str(foto).strip()
            if ruta.startswith("img/") and ".." not in ruta:
                fotos.append(ruta)
        if not fotos:
            raise ValueError(f"{nombre} necesita al menos una foto.")
        fotos = fotos[:1]
        medidas = []
        for medida in item.get("medidas") or []:
            etiqueta = str(medida.get("etiqueta") or "").strip()
            if not medida_valida(etiqueta):
                raise ValueError(f"La medida de {nombre} tiene que entrar en 3 × 2 m.")
            precio = medida.get("precio")
            if precio in ("", None):
                precio = None
            else:
                precio = int(precio)
                if precio <= 0:
                    raise ValueError(f"El precio de {nombre} tiene que ser un número mayor a cero.")
            plazo = medida.get("plazoDias")
            if plazo in ("", None):
                plazo = None
            else:
                plazo = int(plazo)
                if plazo not in PLAZOS:
                    raise ValueError(f"El plazo de {nombre} tiene que ser 10, 15, 20 o 25 días.")
            peso = numero_opcional(medida.get("pesoKg"), f"El peso de {nombre}", 0.1, 50)
            largo = numero_opcional(medida.get("largoCm"), f"El largo del bulto de {nombre}", 1, 200)
            ancho = numero_opcional(medida.get("anchoCm"), f"El ancho del bulto de {nombre}", 1, 200)
            alto = numero_opcional(medida.get("altoCm"), f"El alto del bulto de {nombre}", 1, 200)
            lados = [lado for lado in (largo, ancho, alto) if lado is not None]
            if len(lados) == 3 and sum(lados) > 300:
                raise ValueError(f"El bulto de {nombre} no puede sumar más de 300 cm.")
            medidas.append({
                "etiqueta": etiqueta,
                "precio": precio,
                "plazoDias": plazo,
                "pesoKg": peso,
                "largoCm": largo,
                "anchoCm": ancho,
                "altoCm": alto,
            })
        alfombras.append({
            "id": ident,
            "nombre": nombre,
            "colores": str(item.get("colores") or "").strip(),
            "nota": str(item.get("nota") or "").strip(),
            "medidaReferencia": str(item.get("medidaReferencia") or (medidas[0]["etiqueta"] if medidas else "")).strip(),
            "fotos": fotos,
            "medidas": medidas,
        })
    return {"alfombras": alfombras}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLICO), **kwargs)

    def log_message(self, formato, *args):
        print(f"{self.address_string()} {formato % args}", flush=True)

    def responder(self, codigo, datos, cookie=None):
        cuerpo = json.dumps(datos, ensure_ascii=False).encode("utf-8")
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.send_header("Cache-Control", "no-store")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(cuerpo)

    def leer_cuerpo(self, limite=8_000_000):
        largo = int(self.headers.get("Content-Length") or 0)
        if largo <= 0 or largo > limite:
            raise ValueError("El envío está vacío o es demasiado grande.")
        return self.rfile.read(largo)

    def sesion_ok(self):
        cookie = SimpleCookie(self.headers.get("Cookie", ""))
        token = cookie.get("pisarte_admin")
        if not token:
            return False
        vence = SESIONES.get(token.value)
        if not vence or vence < time.time():
            SESIONES.pop(token.value, None)
            return False
        return True

    def do_GET(self):
        ruta = urlparse(self.path).path
        if ruta == "/api/catalogo":
            self.responder(200, leer_json(CATALOGO, {"alfombras": []}))
            return
        if ruta == "/api/admin/sesion":
            self.responder(200, {"ok": self.sesion_ok(), "desarrollo": CLAVE_DESARROLLO.exists()})
            return
        if ruta == "/data" or ruta.startswith("/data/"):
            self.responder(404, {"error": "No encontrado"})
            return
        super().do_GET()

    def do_POST(self):
        ruta = urlparse(self.path).path
        try:
            if ruta == "/api/admin/entrar":
                self.entrar()
                return
            if ruta == "/api/admin/salir":
                self.salir()
                return
            if ruta == "/api/admin/catalogo":
                self.guardar_catalogo()
                return
            if ruta == "/api/admin/foto":
                self.guardar_foto()
                return
        except ValueError as error:
            self.responder(400, {"error": str(error)})
            return
        self.responder(404, {"error": "No encontrado"})

    def entrar(self):
        ip = self.client_address[0]
        ahora = time.time()
        recientes = [t for t in INTENTOS.get(ip, []) if ahora - t < 600]
        if len(recientes) >= 8:
            self.responder(429, {"error": "Demasiados intentos. Esperá unos minutos."})
            return
        datos = json.loads(self.leer_cuerpo(4000).decode("utf-8"))
        if not clave_correcta(str(datos.get("clave") or "")):
            recientes.append(ahora)
            INTENTOS[ip] = recientes
            self.responder(401, {"error": "La clave no coincide."})
            return
        token = secrets.token_urlsafe(24)
        SESIONES[token] = ahora + 60 * 60 * 12
        self.responder(200, {"ok": True}, cookie=f"pisarte_admin={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200")

    def salir(self):
        cookie = SimpleCookie(self.headers.get("Cookie", ""))
        token = cookie.get("pisarte_admin")
        if token:
            SESIONES.pop(token.value, None)
        self.responder(200, {"ok": True}, cookie="pisarte_admin=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0")

    def guardar_catalogo(self):
        if not self.sesion_ok():
            self.responder(401, {"error": "Entrá con la clave de administración."})
            return
        datos = json.loads(self.leer_cuerpo().decode("utf-8"))
        limpio = limpiar_catalogo(datos)
        guardar_json(CATALOGO, limpio)
        self.responder(200, limpio)

    def guardar_foto(self):
        if not self.sesion_ok():
            self.responder(401, {"error": "Entrá con la clave de administración."})
            return
        tipo = self.headers.get("Content-Type", "")
        if "multipart/form-data" not in tipo or "boundary=" not in tipo:
            raise ValueError("La foto tiene que llegar como archivo.")
        cuerpo = self.leer_cuerpo()
        limite = tipo.split("boundary=", 1)[1].encode("utf-8")
        partes = cuerpo.split(b"--" + limite)
        archivo = None
        nombre = "foto"
        for parte in partes:
            if b"Content-Disposition" not in parte or b"filename=" not in parte:
                continue
            cabeza, _, contenido = parte.partition(b"\r\n\r\n")
            if not contenido:
                continue
            archivo = contenido.rsplit(b"\r\n", 1)[0]
            hallazgo = re.search(br'filename="([^"]+)"', cabeza)
            if hallazgo:
                nombre = hallazgo.group(1).decode("utf-8", "ignore")
            break
        if not archivo:
            raise ValueError("No llegó ninguna foto.")
        extension = Path(nombre).suffix.lower()
        if extension not in {".jpg", ".jpeg", ".png", ".webp"}:
            raise ValueError("Usá una foto JPG, PNG o WEBP.")
        if archivo.startswith(b"\xff\xd8"):
            extension = ".jpg"
        elif archivo.startswith(b"\x89PNG"):
            extension = ".png"
        elif archivo.startswith(b"RIFF") and archivo[8:12] == b"WEBP":
            extension = ".webp"
        else:
            raise ValueError("El archivo no parece una foto.")
        FOTOS.mkdir(parents=True, exist_ok=True)
        destino = FOTOS / f"{secrets.token_hex(8)}{extension}"
        destino.write_bytes(archivo)
        self.responder(200, {"ruta": f"img/cargadas/{destino.name}"})


if __name__ == "__main__":
    asegurar_clave()
    servidor = ThreadingHTTPServer(("127.0.0.1", PUERTO), Handler)
    print(f"PisArte en http://127.0.0.1:{PUERTO}", flush=True)
    servidor.serve_forever()
