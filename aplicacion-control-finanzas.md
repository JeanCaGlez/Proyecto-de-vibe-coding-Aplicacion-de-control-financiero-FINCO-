# Documento de Especificación de Requerimientos: Aplicación de Control Financiero Personal

## Introducción  
Esta aplicación permitirá a los usuarios **registrar y analizar sus finanzas personales**, dando visibilidad clara de sus gastos, ingresos, activos y pasivos. El objetivo es solucionar la falta de control financiero, ofreciendo formularios intuitivos para capturar transacciones y un panel de métricas personalizables para análisis posterior. La app funcionará en una arquitectura web desacoplada (SPA + API REST), siguiendo buenas prácticas de escalabilidad y seguridad【21†L88-L94】【25†L158-L161】. De este modo, usuarios podrán visualizar su *patrimonio neto* (activos menos pasivos) al centralizar todas sus cuentas en un solo lugar【25†L158-L161】.

## Objetivos del Proyecto  
- **Control de gastos y presupuesto:** Facilitar el registro rápido de gastos e ingresos (meta: <10 segundos por transacción)【19†L108-L112】.  
- **Balance de activos y pasivos:** Registrar cuentas financieras (ej. bancos, efectivo, tarjetas, préstamos) y calcular automáticamente saldos y patrimonio neto【19†L184-L193】【25†L158-L161】.  
- **Métricas y reportes personalizables:** Generar informes mensuales con totales por categoría y gráficos de tendencias, permitiendo al usuario “entender a dónde fue su dinero”【19†L108-L112】【19†L120-L124】.  
- **Interacción mediante formularios:** Ofrecer formularios sencillos para ingresar datos (transacciones, cuentas, categorías) y dashboards interactivos para consultar resultados.

## Alcance del Sistema  
Las funcionalidades clave incluirán:  
- **Gestión de Usuarios:** Registro e inicio de sesión seguros (usuario/contraseña, posible MFA).  
- **Transacciones:** Añadir, editar y consultar gastos/ingresos con campos *monto (signado)*, fecha, categoría, etiquetas y notas【19†L169-L177】. Se prevee permitir cargas adicionales (fotos de recibos) y transacciones divididas o transferencias entre cuentas.  
- **Cuentas Financieras:** Definir cuentas de activo (efectivo, banca, inversiones) y de pasivo (tarjetas de crédito, préstamos). Cada cuenta tendrá un tipo y un saldo calculado desde el histórico de transacciones【19†L184-L193】.  
- **Categorías y Presupuestos:** Clasificar gastos por categorías flexibles (editar/nombre libre)【19†L169-L177】. Definir presupuestos por categoría y periodo (mensual, semanal) con reglas (acumular sobrantes o resetear) para el seguimiento y alertas【19†L197-L205】.  
- **Panel de Control:** Pantalla principal con 3–5 elementos claves: gasto del día/mes, presupuesto restante y alertas relevantes【19†L227-L233】. Incluir gráficos sencillos (barras) con desgloses mensuales por categoría【19†L227-L233】.  
- **Búsqueda y Filtros:** Filtrar transacciones por fecha, categoría o cuenta.  
- **Exportación de Datos:** Posible exportación a CSV/Excel para análisis externo.  
- **Informes/Métricas:** Cálculo de patrimonio neto (activos – pasivos) y métricas clave de rendimiento (retención de usuarios, consistencia de registro diario, adherencia a presupuesto)【2†L80-L89】.  

## Requisitos Funcionales  
1. **Registro de usuarios:** Autenticación segura (email/usuario), con opción de 2FA. Roles: usuario normal; futuro rol administrador para soporte.  
2. **Ingreso de transacciones:** Mediante formularios rápidos con validación de datos. Debe soportar flujos rápidos (“+Gasto” destacado) con valores por defecto inteligentes (fecha hoy, cuenta/categoría más reciente)【19†L239-L247】.  
3. **Gestión de cuentas y categorías:** Crear/editar/eliminar cuentas financieras y categorías. Las categorías se pueden ingresar libremente y luego fusionar o reasignar【19†L255-L262】.  
4. **Cálculo de saldos:** El sistema calculará saldos basados en transacciones (campos: monto negativo/positivo según tipo)【19†L169-L177】【19†L184-L193】. Se contemplan dos opciones: cálculo dinámico o snapshots periódicos.  
5. **Reportes y visualizaciones:** Generar resumen mensual y gráfico simple de gastos por categoría【19†L227-L233】. Mostrar alertas de presupuesto cercano o superado.  
6. **Interfaz de análisis:** Permitir al usuario consultar sus datos históricos, filtrar por periodo y generar métricas personalizadas (ej. ahorro acumulado, gastos promedio).  
7. **Configuración del usuario:** Seleccionar moneda local, zona horaria y unidad de tiempo (inicio de mes).  

## Modelo de Datos Propuesto  
El **modelo de datos** deberá ser flexible y normalizado. Entidades principales:  

- **Usuario:** Datos de autenticación y preferencias (moneda, zona horaria).  
- **Transacción:** Fuente de verdad inmutable. Campos típicos: *ID, usuario, monto (negativo=gasto, positivo=ingreso), fecha UTC, categoría (requerida), etiquetas (m:n), notas, recibo adjunto, comerciante, método de pago*【19†L169-L177】. Se soporta transacción dividida y transferencia entre cuentas.  
- **Cuenta:** *ID, usuario, tipo (efectivo, corriente, ahorro, tarjeta, préstamo…), nombre, saldo actual*. El saldo se puede mantener actualizado o calcular desde el historial de transacciones【19†L184-L193】.  
- **Categoría/Etiqueta:** *ID, usuario, nombre, color/icono opcional*. Categorías principales y etiquetas para agrupación flexible【19†L169-L177】.  
- **Presupuesto:** *ID, usuario, periodo (mes, semana, con inicio custom), monto asignado, reglas (acumulación de sobrante)*【19†L197-L205】.  
- **Auditoría:** Registro de cambios importantes (cambios de contraseña, eliminación de cuenta).  
- **API Keys / Sesiones:** Si aplica para autenticación de API móvil.  

Este modelo permitirá expansión futura (multi-moneda con conversión y auditoría de tasa【19†L210-L219】, múltiples usuarios compartiendo presupuestos【19†L201-L208】).

## Diseño de la API y Flujo de Usuario  
La aplicación usará una **API RESTful** que expondrá endpoints para cada entidad. Ejemplos de rutas:  
- `POST /api/auth/register`, `/api/auth/login` (autenticación con JWT).  
- `GET/POST /api/transacciones`, `/api/transacciones/{id}` (gestión de gastos/ingresos).  
- `GET/POST /api/cuentas`, `/api/cuentas/{id}` (gestión de cuentas).  
- `GET /api/reportes/resumen-mensual?mes=...&anio=...` (consulta de métricas y gráficos).  
La API se documentará automáticamente con **OpenAPI/Swagger**【21†L148-L153】. Los formularios de la interfaz llamarán a estos endpoints mediante AJAX.  

En el **flujo de usuario**, tras el login se mostrará el dashboard principal (vista rápida). El usuario podrá añadir transacciones en segundos a través de un formulario emergente, seleccionando cuenta, monto y categoría (o texto libre)【19†L239-L247】【19†L255-L262】. Luego, podrá navegar a secciones de *Cuentas* y *Reportes* para ver detalles. Se recomienda un *onboarding* rápido: elegir moneda + algunas categorías predeterminadas antes de empezar【19†L135-L144】.  

## Arquitectura y Tecnologías  
Se propone una arquitectura **SPA desacoplada**: un front-end moderno (React/Vue/Angular) consumiendo una API REST en el backend【21†L88-L94】. Esto permite equipos independientes de front y back, facilita la seguridad y escalabilidad (datos sólo accesibles vía API)【21†L88-L94】.  

- **Base de datos:** Se sugiere **PostgreSQL** por su fiabilidad, robustez y soporte JSON/extensibilidad【21†L109-L113】.  
- **Backend:** Framework como **Spring Boot (Java)** o equivalente (Node.js/Express, Django) para desarrollar APIs REST. Spring Boot es recomendado por su rapidez de configuración, su seguridad integrada (Spring Security) y compatibilidad con JWT【21†L115-L123】【21†L141-L146】.  
- **ORM/Data Access:** Uso de JPA (Hibernate) o equivalente para CRUD. Manejo de migraciones con Flyway/Liquibase.  
- **Frontend:** Librería moderna de JavaScript (por ej. React) para UI responsiva. SPA para experiencia fluida. Formularios de entrada ágil con validación en cliente.  
- **Autenticación:** Tokens JWT para sesiones seguras【21†L141-L146】; cifrado de contraseñas con bcrypt.  
- **Documentación:** Generar automáticamente docs de la API con Swagger/OpenAPI【21†L148-L153】.  
- **Despliegue:** Entorno Cloud o contenedores (p.ej. Kubernetes) para alta disponibilidad y escalabilidad【21†L195-L203】.  

## Requisitos No Funcionales  
- **Rendimiento:** Respuesta ágil (<2 segundos) en consultas de resumen, escalable a varios cientos de usuarios concurrentes.  
- **Disponibilidad:** 99% uptime (plan de backup y disaster recovery).  
- **Seguridad:** Cifrado de datos en tránsito (TLS/HTTPS) y en reposo. Autenticación multifactor y protección contra ataques comunes (SQLi, XSS) siguiendo estándares OWASP. La app deberá emplear cifrado robusto (SSL 256 bits) y autenticación multifactor, como lo hacen aplicaciones de finanzas populares【25†L158-L161】【25†L259-L262】.  
- **Usabilidad:** Interfaz limpia y accesible. Alerta amigable en caso de errores (mala conexión, datos incorrectos)【19†L227-L233】【19†L255-L262】.  
- **Mantenibilidad:** Código claro con pruebas unitarias completas. APIs versionadas. Logs estructurados y monitoreo (p.ej. Prometheus).  
- **Portabilidad:** La capa lógica aislada permitirá futuros clientes móviles que usen la misma API【21†L88-L94】.  

## Seguridad y Cumplimiento  
Se implementarán **políticas de seguridad estrictas**: comunicaciones seguras (HTTPS), almacenamiento cifrado de información sensible y roles de acceso. Se usará **Spring Security** (o equivalente) para gestionar autorizaciones y se recomienda JWT para sesiones seguras【21†L141-L146】. Además, la app permitirá configuración de PIN o biometría opcional【25†L259-L262】. En el Frontend, las entradas del usuario se validarán para evitar inyecciones. Se deberá contemplar cumplimiento de normativas (por ej. GDPR para privacidad de datos financieros).

## Métricas de Éxito y Rendimiento  
Para medir el éxito se monitorizarán indicadores clave (KPI) como usuarios activos, tasa de retención, consistencia en el registro diario de gastos y porcentaje de presupuestos cumplidos, alineados con objetivos financieros del usuario【2†L82-L90】. El sistema proveerá métricas de rendimiento (tiempo de respuesta de API, uso de CPU/DB) para asegurar la calidad de servicio. 

## Preguntas de Clarificación  
- ¿Cuál es la audiencia objetivo y en qué plataformas debe estar disponible la app (web, Android, iOS)? Esto definirá frameworks y alcance.  
- ¿Se requiere integración con bancos o servicios externos, o todo será ingreso manual por el usuario?  
- ¿Existirán diferentes niveles de usuarios (ej. usuario familiar vs. cuenta individual)?  
- ¿Qué idiomas y monedas deben soportarse inicialmente?

Estas preguntas ayudarán a ajustar detalles de diseño e implementar exactamente lo necesario.