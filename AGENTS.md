# Guía de trabajo del proyecto

Reglas para mantener coherencia entre todas las personas y agentes que trabajan en Personal Finance Manager.

## Idioma

- **Código:** inglés (variables, funciones, archivos, tablas, columnas y endpoints).
- **Documentación e interfaz:** español.
- **Commits:** mensajes claros y descriptivos.

## Stack aprobado

- React + TypeScript + Vite
- Tailwind CSS
- React Router
- Recharts
- Node.js + Express + TypeScript
- PostgreSQL con `pg` y SQL directo
- Zod
- Argon2id
- Sesiones almacenadas en PostgreSQL

No se agregan tecnologías ni dependencias sin aprobación explícita.

## Proceso de trabajo

1. Trabajar por fases y tareas pequeñas.
2. Explicar los cambios propuestos antes de aplicarlos.
3. No instalar dependencias sin autorización.
4. No agregar funcionalidades fuera del MVP aprobado.
5. Actualizar la documentación al cerrar cada módulo.
6. Si una decisión no está clara, preguntar antes de asumirla.

## Convenciones de código

- Separación por capas: `routes → controller → service → repository`.
- Los controladores no contienen reglas de negocio ni SQL.
- Los servicios no conocen detalles de HTTP.
- Los repositorios solo ejecutan SQL parametrizado.
- TypeScript en modo estricto.
- Nombres descriptivos; evitar abreviaturas ambiguas.
- Funciones pequeñas y con una sola responsabilidad.

## Seguridad

- Validar toda entrada con Zod.
- Usar siempre consultas SQL parametrizadas.
- Filtrar cada consulta por el usuario autenticado.
- Hashear contraseñas con Argon2id.
- No exponer datos sensibles en respuestas ni en logs.
- Mantener secretos y credenciales fuera del repositorio.
- Usar cookies de sesión `HttpOnly`.

## Regla del dinero

- Los importes se almacenan en **centavos** usando `BIGINT`.
- No se usa punto flotante para dinero.
- No se convierten importes a `Number` de forma indiscriminada; la conversión, si ocurre, se hace en un único punto y con comprobaciones.

## Integridad

- Usar claves foráneas para las relaciones entre entidades.
- Aplicar restricciones básicas en la base de datos.
- Ejecutar de forma atómica las operaciones que afectan a varias filas, como las transferencias.
- Documentar las reglas específicas al implementar cada módulo.

## Qué evitar

- Lógica de negocio en controladores.
- SQL dentro de servicios o controladores.
- Dependencias innecesarias.
- Complejidad anticipada o diseñar detalles antes de necesitarlos.
- Funcionalidades no aprobadas.
- Cambios grandes sin explicación previa.

## Comandos

Pendiente. Se documentarán en la Fase 1 — Configuración del proyecto.
