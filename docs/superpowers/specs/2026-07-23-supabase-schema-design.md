# Esquema de base de datos Supabase (PostgreSQL) para SmartChef AI

## Contexto

SmartChef AI es una app Angular cuyo frontend usa **Firebase Auth** para login/registro
(`frontend/src/app/core/services/auth.service.ts`). El repo también tiene un `backend/`
(FastAPI, planeado, aún sin código) que usará **Groq** para funciones de IA sobre recetas.

Se necesita una base de datos PostgreSQL en **Supabase** para persistir usuarios, perfiles,
recetas, ingredientes y sus relaciones. Como la autenticación real vive en Firebase (no en
Supabase Auth), Supabase actúa como almacén de datos de aplicación, no como sistema de auth:
`usuario_register` es un espejo (mirror) de los usuarios de Firebase, vinculado por
`firebase_uid`.

## Modelo de acceso

El frontend **no habla directamente con Supabase**. Todo acceso pasa por el backend FastAPI,
que usa la `service_role key` de Supabase (bypassa RLS) y valida el token de Firebase él mismo.
Por eso las tablas de usuario quedan bloqueadas para los roles `anon`/`authenticated` de
Supabase — solo el backend puede leerlas/escribirlas. Las tablas de catálogo (`recetas`,
`ingredientes`, `receta_ingredientes`) sí son de lectura pública, para permitir listar/mostrar
recetas sin pasar por el backend si en el futuro se decide consultarlas directamente.

## Tipos personalizados (ENUMs)

| Tipo | Valores |
|---|---|
| `dificultad_receta` | `facil`, `media`, `dificil` |
| `unidad_cantidad` | `gramos`, `unidades` |
| `categoria_ingrediente` | `verdura`, `fruta`, `carne`, `pescado`, `lacteo`, `cereal`, `especia`, `otro` |

## Tablas

### `usuario_register`
Espejo de los usuarios de Firebase. Un registro por usuario autenticado.

| Columna | Tipo | Restricciones |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `firebase_uid` | `text` | `UNIQUE NOT NULL` — clave de vínculo con Firebase Auth |
| `email` | `text` | `UNIQUE NOT NULL` |
| `nombre` | `text` | `NOT NULL` |
| `created_at` | `timestamptz` | `NOT NULL default now()` |

### `usuario_perfil`
Relación **1:1** con `usuario_register` (comparte la misma PK). Contiene los valores
susceptibles a cambio (a diferencia de los datos de registro, que son fijos tras el alta) y
es el extremo de la relación con `recetas` a través de `usuario_favoritos`.

| Columna | Tipo | Restricciones |
|---|---|---|
| `id` | `uuid` | PK, FK → `usuario_register(id)` `ON DELETE CASCADE` |
| `nombre_visible` | `text` | |
| `avatar_url` | `text` | |
| `bio` | `text` | |
| `updated_at` | `timestamptz` | `NOT NULL default now()`, refrescado por trigger |

Un trigger `AFTER INSERT` en `usuario_register` crea automáticamente la fila de
`usuario_perfil` correspondiente, para que la relación 1:1 nunca quede huérfana y la app no
tenga que hacer dos inserts coordinados.

### `recetas`

| Columna | Tipo | Restricciones |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `titulo` | `text` | `NOT NULL` |
| `descripcion` | `text` | |
| `instrucciones` | `text` | `NOT NULL` |
| `tiempo_preparacion_min` | `integer` | |
| `dificultad` | `dificultad_receta` | |
| `porciones` | `integer` | |
| `imagen_url` | `text` | |
| `created_at` | `timestamptz` | `NOT NULL default now()` |

### `ingredientes`

| Columna | Tipo | Restricciones |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `nombre` | `text` | `UNIQUE NOT NULL` |
| `categoria` | `categoria_ingrediente` | |

### `receta_ingredientes` (tabla intermedia recetas ↔ ingredientes)

| Columna | Tipo | Restricciones |
|---|---|---|
| `receta_id` | `uuid` | FK → `recetas(id)` `ON DELETE CASCADE` |
| `ingrediente_id` | `uuid` | FK → `ingredientes(id)` `ON DELETE RESTRICT` |
| `cantidad` | `numeric` | `NOT NULL`, `CHECK (cantidad > 0)` |
| `unidad` | `unidad_cantidad` | `NOT NULL` |

PK compuesta `(receta_id, ingrediente_id)`.

### `usuario_favoritos` (tabla intermedia usuario_perfil ↔ recetas)

| Columna | Tipo | Restricciones |
|---|---|---|
| `usuario_id` | `uuid` | FK → `usuario_perfil(id)` `ON DELETE CASCADE` |
| `receta_id` | `uuid` | FK → `recetas(id)` `ON DELETE CASCADE` |
| `created_at` | `timestamptz` | `NOT NULL default now()` |

PK compuesta `(usuario_id, receta_id)`.

## Índices

- `receta_ingredientes(receta_id)`, `receta_ingredientes(ingrediente_id)`
- `usuario_favoritos(usuario_id)`, `usuario_favoritos(receta_id)`

(Los `UNIQUE` en `email`, `firebase_uid` e `ingredientes.nombre` ya generan índice implícito.)

## Row Level Security (RLS)

- `recetas`, `ingredientes`, `receta_ingredientes`: RLS activado, política `SELECT` para
  `anon` y `authenticated` (lectura pública). Sin políticas de escritura — solo el backend
  con `service_role` (que ignora RLS) puede insertar/modificar.
- `usuario_register`, `usuario_perfil`, `usuario_favoritos`: RLS activado, **sin políticas** →
  acceso denegado por completo a `anon`/`authenticated`; solo el backend con `service_role`
  puede leer/escribir.

## Fuera de alcance

- No se define aquí ninguna función/endpoint del backend FastAPI que consuma este esquema.
- No se configura Supabase Auth ni "Third-Party Auth" con Firebase — el backend es el único
  puente entre Firebase Auth y Supabase.
- No se añaden columnas de categorización de recetas (p. ej. tipo de plato) ni preferencias
  alimentarias del usuario — no se pidieron y se dejan fuera por YAGNI.

## Verificación

El script SQL resultante debe poder ejecutarse de principio a fin en el SQL Editor de un
proyecto Supabase nuevo sin errores (orden de creación de tipos → tablas → triggers →
políticas respetando dependencias), y `usuario_perfil` debe poblarse automáticamente al
insertar en `usuario_register` (verificable con un `INSERT` de prueba seguido de un `SELECT`
sobre `usuario_perfil`).
