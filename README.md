# Personal Finance Manager

Aplicación web para gestionar finanzas personales: registrar ingresos y gastos, organizar cuentas y entender cómo evoluciona el ahorro.

La moneda principal es el **sol peruano (PEN)** y cada usuario solo puede ver y administrar sus propios datos.

## Estado del proyecto

El proyecto se encuentra en **fase de planificación**. Todavía no hay código de aplicación, dependencias instaladas ni base de datos configurada.

## Stack

| Área | Tecnología |
|---|---|
| Frontend | React + TypeScript + Vite |
| Estilos | Tailwind CSS |
| Navegación | React Router |
| Gráficos | Recharts |
| Backend | Node.js + Express + TypeScript |
| Base de datos | PostgreSQL |
| Acceso a datos | `pg` con SQL directo |
| Validaciones | Zod |
| Contraseñas | Argon2id |
| Autenticación | Sesiones almacenadas en PostgreSQL |

## Estructura del repositorio

```
personal-finance-manager/
├─ frontend/     # Aplicación React (package.json propio)
├─ backend/      # API con Express (package.json propio)
├─ docs/         # Documentación del proyecto
├─ README.md
└─ AGENTS.md
```

Frontend y backend se mantienen como paquetes independientes, cada uno con su propio `package.json`.

## Documentación

- [Visión del producto](docs/01-vision-producto.md)
- [Arquitectura](docs/02-arquitectura.md)
- [Roadmap](docs/06-roadmap.md)

## Cómo ejecutar el proyecto

Pendiente. Se completará en la **Fase 1 — Configuración del proyecto**, cuando exista la estructura inicial, PostgreSQL local con Docker Compose y los comandos de desarrollo.

## Convenciones

- **Código** (variables, funciones, archivos, tablas y endpoints): inglés.
- **Documentación e interfaz**: español.
- **Dinero**: se almacena en centavos usando `BIGINT`.

## Filosofía de trabajo

- Avanzar por fases y tareas pequeñas.
- Explicar las decisiones técnicas antes de aplicarlas.
- No instalar dependencias sin aprobación.
- No agregar funcionalidades fuera del MVP.
- Priorizar seguridad, claridad y mantenibilidad.
# MiBiller2
