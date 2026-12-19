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

Si todavía no hay clave, el servidor crea una de desarrollo y la deja en `data/admin-desarrollo.txt`. Ese archivo no se sube al repositorio. La administración pide esa clave. Sin precio cargado, la ficha sigue a consulta.

## Qué incluye

- Inicio con modelos en movimiento, modelos, proceso, preguntas y contacto.
- Ficha en un recuadro: medida, tiempo aproximado de producción, si es para uno o para regalo, y código postal.
- Botones de WhatsApp con modelo, medida, código postal y, si es regalo, la fecha.
- Logo de PisArte en el encabezado y favicon.
- Rulo, la mascota del taller, como detalle de marca.
- Imágenes de ejemplo de alfombras, marcadas como tales.

## Qué no incluye

- Precios inventados. Solo se muestra el precio de venta que se cargue en administración, como estimativo. Si no hay precio, la ficha queda a consulta.
- Carrito, cuentas ni cobro en la web.
- Cursos.
- Fotos reales de alfombras ni piezas marcadas como disponibles.

El máximo actual en una sola pieza es 3 × 1,80 m.

Cuando haya fotos reales o confirmaciones comerciales, se reemplazan los marcadores de esta versión.
