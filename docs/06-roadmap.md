# Roadmap

Plan de trabajo por fases pequeñas. No hay fechas rígidas: cada fase se cierra cuando cumple su criterio de terminado y la siguiente requiere aprobación.

## Cómo leer este roadmap

Cada fase indica:

- **Objetivo:** qué se busca lograr.
- **Entregables:** qué existirá al terminar.
- **Terminado cuando:** criterio verificable.
- **Documentación:** qué se escribirá al llegar.

## Fases

### Fase 0 — Documentación inicial

**Objetivo:** dejar claras la visión, la arquitectura general y el plan de trabajo.

**Entregables:** `README.md`, `docs/01-vision-producto.md`, `docs/02-arquitectura.md`, `docs/06-roadmap.md` y `AGENTS.md`.

**Terminado cuando:** la documentación está aprobada y no quedan decisiones iniciales pendientes.

**Documentación:** la de esta fase.

---

### Fase 1 — Configuración del proyecto

**Objetivo:** tener un entorno local que arranque frontend y backend.

**Entregables:**

- estructura de `frontend/` y `backend/` con TypeScript;
- configuración base de Vite, Tailwind y React Router;
- servidor Express con un endpoint de salud;
- PostgreSQL local con Docker Compose;
- variables de entorno de ejemplo;
- comandos de desarrollo documentados en el README.

**Terminado cuando:** el frontend y el backend arrancan en local y el endpoint de salud responde.

**Documentación:** instrucciones de ejecución y configuración del entorno.

> Esta fase requiere aprobación de las dependencias antes de instalarlas.

---

### Fase 2 — Base de datos inicial

**Objetivo:** crear el esquema base y el mecanismo de migraciones.

**Entregables:**

- tablas iniciales de usuarios, cuentas, categorías y movimientos;
- sistema de migraciones SQL;
- conexión a PostgreSQL desde el backend.

**Terminado cuando:** las migraciones se aplican desde cero en una base limpia.

**Documentación:** `docs/03-modelo-datos.md` con el modelo real implementado.

---

### Fase 3 — Autenticación

**Objetivo:** permitir que un usuario cree una cuenta e inicie sesión.

**Entregables:**

- registro, inicio y cierre de sesión;
- hash de contraseñas con Argon2id;
- sesiones almacenadas en PostgreSQL;
- rutas protegidas en el frontend.

**Terminado cuando:** un usuario puede registrarse, iniciar sesión y acceder solo a sus datos.

**Documentación:** diseño del módulo de autenticación y sus endpoints.

---

### Fase 4 — Cuentas y categorías

**Objetivo:** que el usuario organice su dinero.

**Entregables:**

- crear, listar, editar y archivar cuentas;
- crear, listar, editar y desactivar categorías;
- pantallas correspondientes en el frontend.

**Terminado cuando:** cada usuario administra únicamente sus cuentas y categorías.

**Documentación:** contratos de API y reglas de estos módulos.

---

### Fase 5 — Movimientos y transferencias

**Objetivo:** registrar la actividad financiera.

**Entregables:**

- registrar, editar y eliminar ingresos y gastos;
- filtros por fecha, cuenta, categoría y tipo;
- transferencias entre cuentas propias como una sola operación.

**Terminado cuando:** los saldos reflejan correctamente los movimientos y las transferencias no se cuentan como ingreso ni gasto.

**Documentación:** contratos de API y reglas de integridad de estos módulos.

---

### Fase 6 — Dashboard

**Objetivo:** visualizar la situación financiera.

**Entregables:**

- saldo total y por cuenta;
- ingresos frente a gastos del mes;
- gasto por categoría;
- evolución mensual con Recharts.

**Terminado cuando:** el dashboard muestra datos consistentes con los movimientos registrados.

**Documentación:** endpoints de reportes y criterios de cálculo.

---

### Fase 7 — Revisión y endurecimiento

**Objetivo:** mejorar la calidad y la seguridad antes de cerrar el MVP.

**Entregables:**

- pruebas de los flujos principales;
- manejo de errores consistente;
- revisión de seguridad y de aislamiento entre usuarios;
- documentación actualizada.

**Terminado cuando:** el criterio de MVP terminado de la visión se cumple y las pruebas principales pasan.

---

### Fase futura — Despliegue

Fuera del MVP actual. Se planificará por separado cuando el producto esté estable en local.

## Reglas del proceso

- Una fase no comienza sin la aprobación de la anterior.
- Las dependencias se instalan solo con autorización.
- No se agregan funcionalidades fuera del MVP.
- La documentación se actualiza al cerrar cada módulo.
