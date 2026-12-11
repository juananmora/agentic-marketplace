# 05. Requisitos no funcionales y seguridad

```mermaid
flowchart LR
  A["Cambios en Git"] --> B["Workflows de validación"]
  B --> C["Generación de datos"]
  C --> D["Despliegue seguro"]
  B --> E["Escaneo de seguridad"]
```

## 1. Rendimiento

- El portal debe generarse y publicarse en un tiempo razonable para un repositorio de tamaño medio.
- El tiempo de carga de la landing y las páginas de listado debe ser aceptable en redes normales.
- La generación de datos no debe depender de interacciones manuales ni de servicios externos no controlados.

## 2. Fiabilidad

- Los workflows deben ser idempotentes.
- La generación de datos debe ser determinista cuando el contenido de entrada no cambie.
- En caso de error durante la generación, el sistema debe publicar un estado explícito o fallar de forma controlada.

## 3. Mantenibilidad

- El código de generación debe ser modular.
- La lógica de descubrimiento debe separarse de la lógica de renderizado.
- El contenido de datos debe ser reusable por múltiples vistas.
- La introducción de un nuevo tipo de recurso debe poder realizarse con cambios localizados.

## 4. Seguridad

### 4.1 Seguridad del contenido

- No deben publicarse secretos ni credenciales en el portal.
- Los datos sensibles de configuración deben mantenerse fuera del repositorio público o del artefacto generado.
- Los agentes, skills, plugins, MCP y sus archivos asociados deben someterse a detección automatizada de secretos antes de publicar.
- Un secreto confirmado o una clave privada debe bloquear la validación y la publicación; el informe debe identificar la regla y la ubicación sin reproducir el valor sensible.

### 4.2 Seguridad de dependencias

- El portal debe usar dependencias verificables y actualizadas.
- Los workflows deben ejecutar escaneos de seguridad y validaciones automatizadas.
- Los scanners y acciones de terceros deben fijarse a una versión o referencia revisada y registrar su procedencia en el resultado.

### 4.3 Seguridad de la pipeline

- Los workflows deben usar permisos mínimos.
- Las acciones que publiquen o ejecuten flujos sensibles deben requerir aprobaciones cuando proceda.
- Las variables de entorno deben tratarse como secretos si contienen información sensible.
- Los resultados de seguridad se deben tratar como datos no confiables: deben validarse contra su esquema antes de mostrarlos o confirmarlos en Git.
- La automatización de commits debe limitar rutas, evitar ejecuciones recursivas y fallar de forma visible ante conflictos o escrituras parciales.

## 5. Compatibilidad

- El portal debe funcionar con Node 22 o la versión mínima soportada por la pila actual.
- El proceso de instalación debe ser reproducible con `npm ci` o equivalente.
- El proyecto debe ser compatible con los entornos de CI y desarrollo estándar.

## 6. Observabilidad

- El sistema debe generar logs útiles de generación, validación y despliegue.
- Los workflows deben exponer mensajes claros de fallo y éxito.
- Debe existir una forma de revisar los resultados de validación y seguridad.
- Cada resultado persistido debe indicar recurso, scanner, versión, fecha, estado y resumen por severidad.

## 7. Escalabilidad

- El sistema debe poder crecer para incluir más agentes, skills y plugins sin reescribir la arquitectura.
- El modelo de datos debe permitir añadir nuevos campos o taxonomías sin romper vistas existentes.
