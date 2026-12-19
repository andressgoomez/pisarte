#!/usr/bin/env python3
"""Ilustraciones de ejemplo marcadas. No son fotos de PisArte ni de Instagram."""

from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "img" / "ejemplos"
OUT.mkdir(parents=True, exist_ok=True)


def marco(w, h, body, title):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">
  <title>{title}</title>
  <rect width="{w}" height="{h}" fill="#efe8dc"/>
  {body}
  <rect x="0" y="0" width="{w}" height="64" fill="#14352c"/>
  <text x="{w/2}" y="42" text-anchor="middle" fill="#f3ead7" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700">IMAGEN DE EJEMPLO</text>
  <rect x="0" y="{h-52}" width="{w}" height="52" fill="#14352c"/>
  <text x="{w/2}" y="{h-20}" text-anchor="middle" fill="#f3ead7" font-family="Inter, Arial, sans-serif" font-size="16">No es una alfombra de PisArte ni de un cliente</text>
</svg>
'''


def piso(w, h):
    tiles = []
    for y in range(64, h - 52, 70):
        tiles.append(f'<line x1="0" y1="{y}" x2="{w}" y2="{y}" stroke="#e2d8c8" stroke-width="2"/>')
    for x in range(0, w, 90):
        tiles.append(f'<line x1="{x}" y1="64" x2="{x}" y2="{h-52}" stroke="#e2d8c8" stroke-width="2"/>')
    return f'<rect x="0" y="64" width="{w}" height="{h-116}" fill="#f4efe6"/>' + "".join(tiles)


def write(name, content):
    (OUT / name).write_text(content, encoding="utf-8")


write(
    "ambiente-inicio.svg",
    marco(
        1200,
        900,
        piso(1200, 900)
        + """
  <rect x="0" y="64" width="1200" height="210" fill="#f7f4ee"/>
  <rect x="70" y="110" width="180" height="120" fill="#d9e0db"/>
  <rect x="980" y="150" width="150" height="18" fill="#cfc6b8"/>
  <ellipse cx="600" cy="620" rx="360" ry="78" fill="#e4dccf"/>
  <path d="M250 470 C 340 430, 420 520, 530 470 S 760 430, 900 500 C 940 560, 900 690, 820 710 L 360 720 C 250 700, 210 560, 250 470 Z" fill="#c45b45"/>
  <path d="M310 530 C 400 500, 470 580, 560 540 S 740 510, 840 560" fill="none" stroke="#e2b15a" stroke-width="28" stroke-linecap="round"/>
  <path d="M340 600 C 430 640, 520 560, 640 620 S 800 650, 860 610" fill="none" stroke="#3f5c4c" stroke-width="22" stroke-linecap="round"/>
  <text x="600" y="400" text-anchor="middle" fill="#5c6560" font-family="Inter, Arial, sans-serif" font-size="24">Ambiente de ejemplo</text>
""",
        "Imagen de ejemplo de un ambiente con una alfombra ilustrada",
    ),
)

write(
    "textura.svg",
    marco(
        900,
        900,
        """
  <rect x="0" y="64" width="900" height="784" fill="#efe6d8"/>
"""
        + "".join(
            f'<circle cx="{70 + (i % 8) * 100}" cy="{150 + (i // 8) * 90}" r="38" fill="{"#c45b45" if i % 3 == 0 else "#d8c4a4" if i % 3 == 1 else "#3f5c4c"}"/>'
            f'<circle cx="{70 + (i % 8) * 100}" cy="{150 + (i // 8) * 90}" r="14" fill="#f3ead7" opacity="0.35"/>'
            for i in range(48)
        )
        + """
  <text x="450" y="800" text-anchor="middle" fill="#5c6560" font-family="Inter, Arial, sans-serif" font-size="22">Textura ilustrada de ejemplo</text>
""",
        "Imagen de ejemplo de textura de tufting",
    ),
)

write(
    "proceso.svg",
    marco(
        1200,
        800,
        """
  <rect x="0" y="64" width="1200" height="684" fill="#f7f4ee"/>
  <rect x="70" y="140" width="320" height="460" rx="18" fill="#e7efe9"/>
  <rect x="440" y="140" width="320" height="460" rx="18" fill="#f3ead7"/>
  <rect x="810" y="140" width="320" height="460" rx="18" fill="#e7efe9"/>
  <rect x="130" y="220" width="200" height="240" fill="#c9d5cc"/>
  <circle cx="600" cy="330" r="88" fill="#14352c"/>
  <path d="M860 250 C 920 230, 980 290, 1040 260 L 1060 430 L 850 440 Z" fill="#c45b45"/>
  <text x="230" y="530" text-anchor="middle" fill="#1c2824" font-family="Inter, Arial, sans-serif" font-size="22">Bastidor</text>
  <text x="600" y="530" text-anchor="middle" fill="#1c2824" font-family="Inter, Arial, sans-serif" font-size="22">Lana</text>
  <text x="970" y="530" text-anchor="middle" fill="#1c2824" font-family="Inter, Arial, sans-serif" font-size="22">Pieza</text>
  <text x="600" y="680" text-anchor="middle" fill="#5c6560" font-family="Inter, Arial, sans-serif" font-size="20">Ilustración de ejemplo, no es foto del taller</text>
""",
        "Ilustración de ejemplo del proceso de trabajo",
    ),
)

piezas = {
    "tendencia": """
  <path d="M180 220 C 280 170, 360 250, 470 210 S 680 180, 740 250 L 760 620 C 700 670, 280 680, 170 620 Z" fill="#d36b78"/>
  <path d="M230 280 C 320 250, 390 330, 500 290 S 650 270, 710 320" fill="none" stroke="#f0c2c6" stroke-width="36" stroke-linecap="round"/>
  <circle cx="340" cy="430" r="54" fill="#8f2f3d"/>
  <circle cx="560" cy="500" r="70" fill="#e8a0a8"/>
""",
    "tinta": """
  <rect x="170" y="210" width="560" height="430" rx="18" fill="#f7f4ee"/>
  <ellipse cx="340" cy="380" rx="120" ry="80" fill="#1c2824"/>
  <ellipse cx="540" cy="460" rx="100" ry="70" fill="#5c6560"/>
  <ellipse cx="470" cy="340" rx="70" ry="50" fill="#2f3834"/>
  <ellipse cx="300" cy="500" rx="60" ry="40" fill="#8a918d"/>
""",
    "gambito-xl": """
  <rect x="150" y="230" width="600" height="400" rx="8" fill="#f7f4ee"/>
"""
    + "".join(
        f'<rect x="{150 + c * 100}" y="{230 + r * 100}" width="100" height="100" fill="{"#1c2824" if (r + c) % 2 == 0 else "#f7f4ee"}"/>'
        for r in range(4)
        for c in range(6)
    ),
    "acido": """
  <rect x="170" y="210" width="560" height="430" rx="16" fill="#2b4c9b"/>
  <path d="M170 320 C 280 250, 360 380, 470 310 S 640 250, 730 330 L 730 640 L 170 640 Z" fill="#e36aa0"/>
  <path d="M170 430 C 300 380, 390 500, 520 440 S 660 400, 730 470 L 730 640 L 170 640 Z" fill="#f0b3d0"/>
""",
    "marco": """
  <rect x="180" y="200" width="540" height="470" rx="8" fill="#1c2824"/>
  <rect x="240" y="250" width="420" height="370" fill="#e8dfd0"/>
  <rect x="300" y="300" width="300" height="270" fill="#1c2824"/>
""",
    "chicle": """
  <rect x="160" y="200" width="580" height="470" rx="10" fill="#f3c6d4"/>
"""
    + "".join(
        f'<rect x="{160 + c * 145}" y="{200 + r * 117}" width="145" height="117" fill="{"#e38aa8" if (r + c) % 2 == 0 else "#f8e4eb"}"/>'
        for r in range(4)
        for c in range(4)
    )
    + """
  <ellipse cx="320" cy="360" rx="64" ry="46" fill="#c45b6a" opacity="0.88"/>
  <ellipse cx="560" cy="500" rx="80" ry="50" fill="#8f2f3d" opacity="0.82"/>
""",
}

nombres = {
    "tendencia": "Tendencia",
    "tinta": "Tinta",
    "gambito-xl": "Gambito XL",
    "acido": "Ácido",
    "marco": "Marco",
    "chicle": "Chicle",
}

for key, dibujo in piezas.items():
    nombre = nombres[key]
    write(
        f"{key}.svg",
        marco(
            900,
            900,
            piso(900, 900)
            + dibujo
            + f'<text x="450" y="800" text-anchor="middle" fill="#5c6560" font-family="Inter, Arial, sans-serif" font-size="22">{nombre} · ilustración de ejemplo</text>',
            f"Imagen de ejemplo del modelo {nombre}",
        ),
    )
    write(
        f"{key}-ambiente.svg",
        marco(
            1200,
            900,
            piso(1200, 900)
            + """
  <rect x="0" y="64" width="1200" height="230" fill="#f7f4ee"/>
  <rect x="80" y="120" width="220" height="130" fill="#d5ddd8"/>
  <rect x="860" y="300" width="240" height="90" fill="#cfc6b8"/>
  <ellipse cx="620" cy="640" rx="300" ry="70" fill="#e4dccf"/>
  <g transform="translate(150 40) scale(0.92)">
"""
            + dibujo
            + f"""
  </g>
  <text x="600" y="400" text-anchor="middle" fill="#5c6560" font-family="Inter, Arial, sans-serif" font-size="24">Ambiente de ejemplo · {nombre}</text>""",
            f"Imagen de ejemplo en ambiente del modelo {nombre}",
        ),
    )

print(f"wrote examples to {OUT}")
