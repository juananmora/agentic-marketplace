# 01. Alcance y objetivos

```mermaid
flowchart LR
  A["Objetivo de negocio"] --> B["Portal de recursos"]
  B --> C["Descubrimiento"]
  B --> D["Validación"]
  B --> E["Publicación"]
```

## 1. Objetivo general

Crear un portal corporativo para descubrir, revisar, validar y distribuir recursos de IA reutilizables y personalizados, centrados en agentes, skills, plugins y servidores MCP.

## 2. Objetivos de negocio

- Reducir la duplicación de conocimiento y comportamiento entre equipos.
- Hacer visible el catálogo de recursos disponibles.
- Facilitar la adopción de agentes y skills por parte de equipos de desarrollo y arquitectura.
- Permitir evaluar los recursos por seguridad, validación y gobierno.
- Asegurar que los recursos se publiquen desde Git de forma trazable.

## 3. Objetivos funcionales

- Descubrir recursos automáticamente desde carpetas del repositorio.
- Mostrar inventario de recursos con filtros y búsquedas.
- Mostrar detalles completos de cada recurso con contexto de uso, documentos, versiones y estado.
- Mantener un modelo de gobierno con metadatos y taxonomías SDLC.
- Integrar validaciones automáticas al hacer cambios.
- Publicar el portal en GitHub Pages.

## 4. Alcance en-scope

- Catalogación y visualización de agentes, skills, plugins y MCP.
- Detalle de recursos con documentación, versión, owner, impacto y estado.
- Validación automatizada de estructura y conformidad.
- Escaneo de seguridad y validación de agentes, skills, plugins y MCP.
- Persistencia versionada de scores, vulnerabilidades, hallazgos y estados de validación.
- Generación de datos desde Git para un portal estático.
- Publicación automática en GitHub Pages.

## 5. Fuera de alcance

- Ejecutar agentes de forma interactiva desde el portal.
- Ejecutar modelos o APIs de terceros desde el catálogo.
- Almacenar secretos o credenciales en el sitio.
- Reemplazar el sistema de distribución de clientes específicos.
- Proporcionar un marketplace alternativo con lógica de instalación distinta a la del cliente objetivo.

## 6. Usuarios principales

- Desarrolladores de software.
- Arquitectos y equipos de plataforma.
- Equipos de seguridad y gobierno.
- Equipos de producto o enablement.
- Consumidores de recursos de IA en GitHub Copilot y Codex.

## 7. Requisitos de alto nivel

1. El contenido debe ser editable en Git.
2. El portal debe ser generativo y estático.
3. Debe existir un proceso de validación previo a publicar.
4. Debe haber trazabilidad de cambios y publicación.
5. Debe admitir múltiples entornos (Copilot y Codex).
6. Debe cubrir tanto recursos portables como extensiones específicas de cliente.
7. Los resultados automáticos deben ser reproducibles, auditables e idempotentes.
