# PisArte Alfombras

Web del taller para mostrar diseños y recibir consultas por WhatsApp. Andrés carga alfombras desde la administración, sin tocar código.

## Cómo verla en local

```bash
npm install
npm run dev
```

Después abrí `http://127.0.0.1:4174`. La administración está en `/admin.html`.

En local los datos quedan en `.pglite/`. Publicada, la app guarda modelos, fotos, medidas, precios y plazos en su base Postgres. Lo que se escribe en disco no se conserva al publicar.

Una app privada pide el ingreso de Grok Build. No hay una clave de administración aparte.

## Administración

En la administración se carga una foto por alfombra, más nombre, medidas, precio de venta, plazo y bulto. No se cargan costos del taller. Sin precio cargado, la ficha sigue a consulta. El plazo es aproximado y sigue el lado más largo: 10 días hasta 1 m, 15 hasta 1,50 m, 20 hasta 2 m y 25 hasta 3 × 2 m.

El envío por Correo Argentino no se cotiza en esta versión. El código postal queda en la ficha y el envío se confirma por WhatsApp.

## Qué incluye

- Inicio con modelos, proceso, preguntas y contacto.
- Ficha con medida, precio estimativo por transferencia, plazo y código postal.
- Botones de WhatsApp con modelo, medida, precio estimativo y plazo.
- Administración para cargar el catálogo.

## Qué no incluye

- Precios inventados. Solo se muestra el precio de venta por transferencia cargado en administración.
- Carrito, cuentas ni cobro en la web.
- Fotos reales de alfombras, hasta que el taller las cargue.

El máximo actual en una sola pieza es 3 × 2 m.
