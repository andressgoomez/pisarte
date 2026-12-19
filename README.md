# PisArte Alfombras

Primera versión de la web del taller. Es una sola página, pensada para el celular, para mostrar diseños y recibir consultas por WhatsApp.

Esta versión es para revisión. No está publicada.

## Cómo verla en local

```bash
python3 servidor.py
```

Después abrí `http://127.0.0.1:4173`.

## Administración

Andrés carga alfombras en `http://127.0.0.1:4173/admin.html`.

Si todavía no hay clave, el servidor crea una de desarrollo y la deja en `data/admin-desarrollo.txt`. Ese archivo no se sube al repositorio. La administración pide esa clave. Sin precio cargado, la ficha sigue a consulta. Cada medida puede tener plazo de 10, 15, 20 o 25 días, peso y medidas del bulto. El plazo es aproximado y sigue el lado más largo: 10 días hasta 1 m, 15 hasta 1,50 m, 20 hasta 2 m y 25 hasta 3 × 2 m.

El envío por Correo Argentino no se cotiza en esta versión. La API de MiCorreo pide usuario, contraseña y el identificador de cliente, y la de PAQ.AR pide el código de acuerdo y la API key. Esas credenciales no están. El código postal queda en la ficha y el envío se confirma por WhatsApp.

## Qué incluye

- Inicio con modelos en movimiento, modelos, proceso, preguntas y contacto.
- Ficha en un recuadro: medida, plazo de producción de esa medida, si es para uno o para regalo, y código postal. El envío se confirma por WhatsApp.
- Botones de WhatsApp con modelo, medida, precio estimativo, plazo, código postal y, si es regalo, la fecha.
- Logo de PisArte en el encabezado y favicon.
- Rulo, la mascota del taller, como detalle de marca.
- Imágenes de ejemplo de alfombras, marcadas como tales.

## Qué no incluye

- Precios inventados. Solo se muestra el precio de venta por transferencia que se cargue en administración, como estimativo. Si no hay precio, la ficha queda a consulta. Las cuotas no son el precio principal.
- Carrito, cuentas ni cobro en la web.
- Cursos.
- Fotos reales de alfombras ni piezas marcadas como disponibles.

El máximo actual en una sola pieza es 3 × 2 m.

Cuando haya fotos reales o confirmaciones comerciales, se reemplazan los marcadores de esta versión.
