# Arquitectura

Este documento describe la organización general del sistema. Los detalles internos de cada módulo se definirán cuando lleguemos a implementarlo.

## Estilo: monolito modular por capas

El backend será un **monolito modular**: una sola aplicación con módulos separados por dominio y capas con responsabilidades claras.

```
routes → controller → service → repository → PostgreSQL
```

| Capa | Responsabilidad |
|---|---|
| Routes | Define los endpoints y los middlewares que aplican. |
| Controller | Traduce HTTP a operaciones del dominio; no contiene reglas de negocio ni SQL. |
| Service | Reglas de negocio, autorización por propietario y coordinación de operaciones. |
| Repository | Consultas SQL parametrizadas. Toda consulta filtra por el usuario autenticado. |

¿Por qué este estilo?

- Es sencillo de entender para quien está aprendiendo.
- Evita mezclar HTTP, lógica de negocio y SQL.
- Permite crecer por módulos sin rehacer la aplicación.
- Deja la puerta abierta a separar servicios en el futuro, si algún día hiciera falta.

## Frontend y backend

- **Frontend:** aplicación React que consume la API. Se encarga de la interfaz, la navegación, los formularios y los gráficos.
- **Backend:** API REST con Express. Se encarga de la autenticación, las reglas de negocio, la validación y el acceso a datos.
- La comunicación será por **API REST versionada** bajo `/api/v1`.

En desarrollo, el frontend se conectará a la API mediante un proxy local para que ambas partes se comporten como un mismo origen. Esto simplifica el manejo de cookies de sesión.

## Estructura de carpetas propuesta

```
personal-finance-manager/
├─ frontend/
│  └─ src/
│     ├─ app/           # router, providers y layout
│     ├─ features/      # auth, accounts, categories, transactions, dashboard
│     ├─ components/    # componentes reutilizables de interfaz
│     ├─ lib/           # cliente HTTP, formateo de moneda, utilidades
│     └─ hooks/
├─ backend/
│  └─ src/
│     ├─ config/        # configuración y variables de entorno
│     ├─ db/            # conexión y migraciones
│     ├─ modules/       # auth, users, accounts, categories, transactions, reports
│     ├─ shared/        # errores, middlewares y utilidades comunes
│     └─ app.ts / server.ts
└─ docs/
```

Cada módulo del backend agrupará sus rutas, controlador, servicio, repositorio y validaciones. La estructura exacta se ajustará al implementar el primer módulo.

## Flujo de una petición

Ejemplo simplificado: crear una cuenta.

1. El frontend envía `POST /api/v1/accounts`.
2. El middleware comprueba que exista una sesión válida.
3. La ruta valida el cuerpo con Zod.
4. El controlador llama al servicio de cuentas.
5. El servicio aplica las reglas de negocio y asigna el usuario autenticado.
6. El repositorio ejecuta el `INSERT` con SQL parametrizado.
7. La API responde con la cuenta creada.
8. El frontend actualiza la lista de cuentas.

## Decisiones iniciales

| Tema | Decisión |
|---|---|
| Autenticación | Sesiones almacenadas en PostgreSQL, con cookie de sesión. |
| Contraseñas | Hash con Argon2id; nunca se almacenan en texto plano. |
| Validación | Zod en la entrada de la API y en las variables de entorno. |
| Acceso a datos | SQL directo y parametrizado con `pg`; sin ORM. |
| Dinero | Centavos en columnas `BIGINT`, nunca decimales flotantes. |
| Privacidad | Toda consulta se filtra por el usuario autenticado. |
| Transferencias | Se tratan como una sola operación lógica entre dos cuentas propias. |
| Idiomas | Código en inglés; documentación e interfaz en español. |

Los detalles de cada decisión se ampliarán en el documento del módulo correspondiente.

## Seguridad base

- Contraseñas con Argon2id.
- Sesión con cookie `HttpOnly`.
- Validación de toda entrada con Zod.
- SQL siempre parametrizado.
- Aislamiento de datos por usuario en cada consulta.
- Secretos y credenciales fuera del repositorio.
- Mensajes de error sin datos internos sensibles.

## Integridad base

- Claves foráneas para relaciones entre entidades.
- Restricciones básicas en la base de datos (por ejemplo, importes positivos y tipos válidos).
- Operaciones que afectan a varias filas —como una transferencia— se ejecutan de forma atómica.
- Las reglas de integridad más específicas se definirán al implementar cada módulo.

## Qué se definirá después, por módulo

Al llegar a cada módulo se documentará:

- su modelo de datos detallado;
- sus contratos de API;
- sus reglas de integridad y validaciones específicas;
- el manejo de errores;
- las pruebas necesarias.

Esto evita diseñar complejidad antes de necesitarla y mantiene la documentación cercana al código.
