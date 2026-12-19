create table if not exists alfombras (
  id text primary key,
  nombre text not null,
  colores text not null default '',
  nota text not null default '',
  medida_referencia text not null default '',
  fotos jsonb not null default '[]'::jsonb,
  orden integer not null default 0
);

create table if not exists medidas (
  alfombra_id text not null references alfombras(id),
  etiqueta text not null,
  precio integer,
  plazo_dias integer,
  peso_kg numeric,
  largo_cm numeric,
  ancho_cm numeric,
  alto_cm numeric,
  orden integer not null default 0,
  primary key (alfombra_id, etiqueta)
);

create table if not exists fotos (
  id text primary key,
  tipo text not null,
  datos text not null
);

insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ('tendencia', 'Tendencia', 'Rosa y rojo', 'También hay una versión fucsia y beige roca, en 120 × 80 cm.', '120 × 80 cm', '["img/ejemplos/tendencia-taller.png"]'::jsonb, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '60 × 40 cm', 130000, 10, null, null, null, null, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '50 × 70 cm', 155000, 10, null, null, null, null, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '90 × 60 cm', 195000, 10, null, null, null, null, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '120 × 60 cm', 225000, 15, null, null, null, null, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '120 × 80 cm', 260000, 15, null, null, null, null, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '100 × 100 cm', 265000, 10, null, null, null, null, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '150 × 100 cm', 325000, 15, null, null, null, null, 6);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '180 × 120 cm', 425000, 20, null, null, null, null, 7);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '150 × 150 cm', 425000, 15, null, null, null, null, 8);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '200 × 130 cm', 470000, 20, null, null, null, null, 9);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '220 × 145 cm', 570000, 25, null, null, null, null, 10);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '200 × 180 cm', 645000, 20, null, null, null, null, 11);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '240 × 160 cm', 690000, 25, null, null, null, null, 12);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '200 × 200 cm', 720000, 20, null, null, null, null, 13);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '250 × 200 cm', 900000, 25, null, null, null, null, 14);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '280 × 200 cm', 999999, 25, null, null, null, null, 15);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tendencia', '300 × 200 cm', 1030000, 25, null, null, null, null, 16);

insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ('tinta', 'Tinta', 'Blanco y negro, con manchas orgánicas', '', '150 × 100 cm', '["img/ejemplos/tinta-taller.png"]'::jsonb, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '60 × 40 cm', 130000, 10, null, null, null, null, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '50 × 70 cm', 155000, 10, null, null, null, null, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '90 × 60 cm', 195000, 10, null, null, null, null, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '120 × 60 cm', 225000, 15, null, null, null, null, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '120 × 80 cm', 260000, 15, null, null, null, null, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '100 × 100 cm', 265000, 10, null, null, null, null, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '150 × 100 cm', 325000, 15, null, null, null, null, 6);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '180 × 120 cm', 425000, 20, null, null, null, null, 7);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '150 × 150 cm', 425000, 15, null, null, null, null, 8);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '200 × 130 cm', 470000, 20, null, null, null, null, 9);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '220 × 145 cm', 570000, 25, null, null, null, null, 10);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '200 × 180 cm', 645000, 20, null, null, null, null, 11);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '240 × 160 cm', 690000, 25, null, null, null, null, 12);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '200 × 200 cm', 720000, 20, null, null, null, null, 13);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '250 × 200 cm', 900000, 25, null, null, null, null, 14);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '280 × 200 cm', 999999, 25, null, null, null, null, 15);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('tinta', '300 × 200 cm', 1030000, 25, null, null, null, null, 16);

insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ('gambito-xl', 'Gambito XL', 'Damero', '', '180 × 120 cm', '["img/ejemplos/gambito-xl-taller.png"]'::jsonb, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '60 × 40 cm', 130000, 10, null, null, null, null, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '50 × 70 cm', 155000, 10, null, null, null, null, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '90 × 60 cm', 195000, 10, null, null, null, null, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '120 × 60 cm', 225000, 15, null, null, null, null, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '120 × 80 cm', 260000, 15, null, null, null, null, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '100 × 100 cm', 265000, 10, null, null, null, null, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '150 × 100 cm', 325000, 15, null, null, null, null, 6);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '180 × 120 cm', 425000, 20, null, null, null, null, 7);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '150 × 150 cm', 425000, 15, null, null, null, null, 8);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '200 × 130 cm', 470000, 20, null, null, null, null, 9);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '220 × 145 cm', 570000, 25, null, null, null, null, 10);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '200 × 180 cm', 645000, 20, null, null, null, null, 11);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '240 × 160 cm', 690000, 25, null, null, null, null, 12);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '200 × 200 cm', 720000, 20, null, null, null, null, 13);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '250 × 200 cm', 900000, 25, null, null, null, null, 14);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '280 × 200 cm', 999999, 25, null, null, null, null, 15);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('gambito-xl', '300 × 200 cm', 1030000, 25, null, null, null, null, 16);

insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ('acido', 'Ácido', 'Ondas rosa y azul intenso', '', '150 × 100 cm', '["img/ejemplos/acido-taller.png"]'::jsonb, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '60 × 40 cm', 130000, 10, null, null, null, null, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '50 × 70 cm', 155000, 10, null, null, null, null, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '90 × 60 cm', 195000, 10, null, null, null, null, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '120 × 60 cm', 225000, 15, null, null, null, null, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '120 × 80 cm', 260000, 15, null, null, null, null, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '100 × 100 cm', 265000, 10, null, null, null, null, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '150 × 100 cm', 325000, 15, null, null, null, null, 6);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '180 × 120 cm', 425000, 20, null, null, null, null, 7);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '150 × 150 cm', 425000, 15, null, null, null, null, 8);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '200 × 130 cm', 470000, 20, null, null, null, null, 9);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '220 × 145 cm', 570000, 25, null, null, null, null, 10);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '200 × 180 cm', 645000, 20, null, null, null, null, 11);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '240 × 160 cm', 690000, 25, null, null, null, null, 12);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '200 × 200 cm', 720000, 20, null, null, null, null, 13);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '250 × 200 cm', 900000, 25, null, null, null, null, 14);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '280 × 200 cm', 999999, 25, null, null, null, null, 15);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('acido', '300 × 200 cm', 1030000, 25, null, null, null, null, 16);

insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ('marco', 'Marco', 'Negro y beige', '', '120 × 80 cm', '["img/ejemplos/marco-taller.png"]'::jsonb, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '60 × 40 cm', 130000, 10, null, null, null, null, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '50 × 70 cm', 155000, 10, null, null, null, null, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '90 × 60 cm', 195000, 10, null, null, null, null, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '120 × 60 cm', 225000, 15, null, null, null, null, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '120 × 80 cm', 260000, 15, null, null, null, null, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '100 × 100 cm', 265000, 10, null, null, null, null, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '150 × 100 cm', 325000, 15, null, null, null, null, 6);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '180 × 120 cm', 425000, 20, null, null, null, null, 7);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '150 × 150 cm', 425000, 15, null, null, null, null, 8);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '200 × 130 cm', 470000, 20, null, null, null, null, 9);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '220 × 145 cm', 570000, 25, null, null, null, null, 10);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '200 × 180 cm', 645000, 20, null, null, null, null, 11);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '240 × 160 cm', 690000, 25, null, null, null, null, 12);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '200 × 200 cm', 720000, 20, null, null, null, null, 13);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '250 × 200 cm', 900000, 25, null, null, null, null, 14);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '280 × 200 cm', 999999, 25, null, null, null, null, 15);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('marco', '300 × 200 cm', 1030000, 25, null, null, null, null, 16);

insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ('chicle', 'Chicle', 'Damero rosa con manchas', '', '200 × 130 cm', '["img/ejemplos/chicle-taller.png"]'::jsonb, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '60 × 40 cm', 130000, 10, null, null, null, null, 0);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '50 × 70 cm', 155000, 10, null, null, null, null, 1);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '90 × 60 cm', 195000, 10, null, null, null, null, 2);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '120 × 60 cm', 225000, 15, null, null, null, null, 3);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '120 × 80 cm', 260000, 15, null, null, null, null, 4);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '100 × 100 cm', 265000, 10, null, null, null, null, 5);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '150 × 100 cm', 325000, 15, null, null, null, null, 6);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '180 × 120 cm', 425000, 20, null, null, null, null, 7);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '150 × 150 cm', 425000, 15, null, null, null, null, 8);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '200 × 130 cm', 470000, 20, null, null, null, null, 9);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '220 × 145 cm', 570000, 25, null, null, null, null, 10);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '200 × 180 cm', 645000, 20, null, null, null, null, 11);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '240 × 160 cm', 690000, 25, null, null, null, null, 12);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '200 × 200 cm', 720000, 20, null, null, null, null, 13);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '250 × 200 cm', 900000, 25, null, null, null, null, 14);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '280 × 200 cm', 999999, 25, null, null, null, null, 15);
insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden) values ('chicle', '300 × 200 cm', 1030000, 25, null, null, null, null, 16);

