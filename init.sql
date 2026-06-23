CREATE SCHEMA IF NOT EXISTS estudiantes;

CREATE TABLE IF NOT EXISTS estudiantes.sexo (
  id SERIAL PRIMARY KEY,
  descripcion VARCHAR(30) NOT NULL
);

CREATE TABLE IF NOT EXISTS estudiantes.etnia (
  id SERIAL PRIMARY KEY,
  descripcion VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS estudiantes.estudiante (
  id SERIAL PRIMARY KEY,
  nombres VARCHAR(60) NOT NULL,
  paterno VARCHAR(30) NOT NULL,
  materno VARCHAR(30),
  sexo_id INTEGER NOT NULL,
  direccion VARCHAR(200),
  etnia_id INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO estudiantes.sexo (id, descripcion) VALUES
  (1, 'Masculino'),
  (2, 'Femenino')
ON CONFLICT (id) DO NOTHING;

INSERT INTO estudiantes.etnia (id, descripcion) VALUES
  (1, 'Mestizo'),
  (2, 'Miskito'),
  (3, 'Creole'),
  (4, 'Rama'),
  (5, 'Mayangna'),
  (6, 'Garífuna'),
  (7, 'Chorotega'),
  (8, 'Náhuatl'),
  (9, 'Blanco'),
  (10, 'Otro')
ON CONFLICT (id) DO NOTHING;

INSERT INTO estudiantes.estudiante (nombres, paterno, materno, sexo_id, direccion, etnia_id) VALUES
  ('Carlos Alberto', 'Mamani', 'Flores', 1, 'Av. Siempre Viva 123', 1),
  ('María Elena', 'Quispe', 'Choque', 2, 'Calle Bolívar 456', 2),
  ('Juan José', 'Pérez', 'García', 1, 'Zona Central 789', 1),
  ('Ana Belén', 'Condori', 'Morales', 2, 'Calle 6 de Agosto 321', 3),
  ('Pedro Luis', 'Gutiérrez', 'Rojas', 1, 'Av. América 654', 6),
  ('Lucía Fernanda', 'Vargas', 'López', 2, 'Calle Potosí 987', 1),
  ('Diego Alejandro', 'Ramírez', 'Cruz', 1, 'Av. Busch 147', 9),
  ('Sofía Valeria', 'Torrez', 'Paco', 2, 'Calle Linares 258', 7),
  ('Miguel Ángel', 'Morales', 'Ramos', 1, 'Zona Sur 369', 4),
  ('Camila Andrea', 'Flores', 'Mendoza', 2, 'Av. Arce 741', 10),
  ('Jorge Daniel', 'Huarachi', 'Apaza', 1, 'Calle Comercio 852', 5),
  ('Valentina Paz', 'Choque', 'Mamani', 2, 'Calle Junín 963', 2),
  ('Andrés Felipe', 'Cárdenas', 'Paredes', 1, 'Av. 16 de Julio 159', 8),
  ('Gabriela Alejandra', 'Ríos', 'Vargas', 2, 'Calle Mercado 753', 3),
  ('Pablo Sebastián', 'Cruz', 'Torrico', 1, 'Zona Norte 951', 1);
