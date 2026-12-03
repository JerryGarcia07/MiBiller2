# Visión del producto

## El problema

Llevar el control de las finanzas personales suele hacerse en hojas de cálculo o aplicaciones genéricas que no muestran con claridad tres cosas básicas:

- cuánto dinero se tiene realmente;
- en qué se está gastando;
- cómo evoluciona el ahorro con el tiempo.

Personal Finance Manager busca responder esas preguntas con un registro simple y reportes claros.

## Usuario objetivo

Una persona que administra sus finanzas personales y quiere:

- registrar sus ingresos y gastos sin complicaciones;
- separar su dinero por cuentas (efectivo, banco, ahorro, tarjeta de crédito);
- mantener sus datos completamente privados.

Cada usuario tiene sus propias cuentas, categorías y movimientos. No existen cuentas compartidas ni visibilidad entre usuarios.

## Principios

- **Privacidad por diseño:** un usuario nunca puede acceder a datos de otro.
- **Registro rápido, análisis claro:** capturar un movimiento debe ser sencillo; el valor está en los reportes.
- **Moneda principal PEN**, con un modelo que no impida otras monedas en el futuro.
- **Web primero**, con una API que permita una app móvil más adelante.

## Objetivos

- Registrar ingresos y gastos en cuentas propias.
- Conocer el saldo de cada cuenta y el dinero disponible total.
- Visualizar el flujo mensual de ingresos y gastos.
- Medir el ahorro acumulado.
- Aprender desarrollo Full Stack mientras se construye una aplicación real.

## Alcance del MVP

1. **Autenticación**
   - Registro, inicio de sesión y cierre de sesión.
2. **Cuentas**
   - Crear y administrar cuentas de tipo efectivo, banco, ahorro y tarjeta de crédito.
3. **Categorías**
   - Categorías propias de ingreso y de gasto.
4. **Movimientos**
   - Registrar, editar y eliminar ingresos y gastos, con filtros básicos.
5. **Transferencias**
   - Mover dinero entre cuentas propias como una sola operación.
6. **Dashboard**
   - Saldos, ingresos frente a gastos del mes, gasto por categoría y evolución mensual con gráficos.

## Fuera del MVP

No se implementará sin una aprobación explícita:

- presupuestos por categoría;
- metas de ahorro con aportes;
- movimientos recurrentes o suscripciones;
- importación de extractos bancarios;
- conversión entre monedas y tipos de cambio;
- cuentas compartidas o multiusuario;
- notificaciones y adjuntos;
- aplicación móvil;
- despliegue en producción.

## Criterio de MVP terminado

Un usuario puede registrarse, crear sus cuentas y categorías, registrar movimientos y transferencias, y ver sus saldos y reportes en el dashboard, sin poder acceder a los datos de otra persona.

## Qué queremos aprender

| Área | Aprendizaje esperado |
|---|---|
| Frontend | Componentes, rutas protegidas, formularios y gráficos con React y TypeScript. |
| Backend | API REST, separación por capas, validación y manejo de errores con Express. |
| Base de datos | Modelado relacional, SQL directo, migraciones e integridad de datos. |
| Seguridad | Sesiones, hash de contraseñas y aislamiento de datos por usuario. |
| Proceso | Trabajo por fases, documentación de decisiones y revisión continua. |
