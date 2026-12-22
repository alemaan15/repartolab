-- Solo se ejecuta la primera vez, cuando el volumen de Postgres está vacío
CREATE TABLE pedidos (
  id             UUID PRIMARY KEY,
  cliente        TEXT NOT NULL,
  restaurante    TEXT NOT NULL,
  descripcion    TEXT NOT NULL,
  estado         TEXT NOT NULL CHECK (estado IN ('pendiente', 'aceptado', 'en_reparto', 'entregado', 'cancelado')),
  creado_en      TIMESTAMPTZ NOT NULL DEFAULT now(),
  actualizado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO pedidos (id, cliente, restaurante, descripcion, estado) VALUES
  ('11111111-1111-4111-8111-111111111111', 'Adrián', 'Pizzería Benicalap', 'Pizza barbacoa', 'pendiente'),
  ('22222222-2222-4222-8222-222222222222', 'Adrián', 'Ramen Ruzafa', 'Ramen tonkotsu', 'aceptado');
