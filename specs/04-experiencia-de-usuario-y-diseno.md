# 04. Experiencia de usuario y diseño

```mermaid
flowchart TD
  A["Usuario entra al portal"] --> B["Visualiza resumen"]
  B --> C["Explora catálogo"]
  C --> D["Filtra y ordena"]
  D --> E["Accede a detalle"]
  E --> F["Consulta documentación y estado"]
```

## 1. Objetivos de UX

El portal debe ser:

- Fácil de explorar en pocos clics.
- Visible para usuarios técnicos y no técnicos.
- Consistente en navegación, lenguaje y jerarquías visuales.
- Accesible en teclado, contraste y semántica.
- Rápido de cargar y simple de mantener.

## 2. Principios visuales

- Diseño limpio y profesional, orientado a producto y gobierno.
- Jerarquía clara de títulos, filtros y tarjetas.
- Uso moderado de color para resaltar estado, validación y tipo de recurso.
- Adoptar un sistema de diseño consistente con tipografías, espaciado y componentes reutilizables.
- Asegurar legibilidad en pantallas pequeñas y grandes.

## 3. Requisitos de navegación

- La navegación principal debe incluir acceso a inventario, agentes, skills, plugins, MCP, documentación y gobierno.
- Cada vista debe tener una ruta clara y un breadcrumb simple.
- Los filtros deben ser visibles y aplicarse sin recargar la página completa.
- Los estados vacíos deben explicar qué hacer a continuación.
- Cada opción del menú debe mostrar al usuario una expectativa clara de contenido: por ejemplo, si entra en agentes, debe ver un inventario de agentes y no un conjunto mixto de recursos.

## 4. Requisitos de percepción del usuario por opción

- En la vista de inicio, el usuario debe ver un resumen del catálogo, enlaces rápidos y una guía de qué puede encontrar en cada sección.
- En agentes, el usuario debe ver nombre, descripción, entorno, owner, versión y estado del agente.
- En skills, el usuario debe ver origen, seguridad, relación con plugin o agente y documentación asociada.
- En plugins, el usuario debe ver versión, validación, skills incluidas, vulnerabilidades agregadas y estado general del plugin.
- En MCP, el usuario debe ver transporte, endpoint o comando y relación con el plugin asociado.
- En SDLC y gobierno, el usuario debe ver cómo se clasifica el recurso por arquitectura, fase y capacidad transversal.

## 5. Requisitos de listado

- Cada tarjeta debe incluir: nombre, descripción breve, tipo, estado y metadata relevante.
- El estado debe resaltarse visualmente con colores o iconos accesibles.
- El diseño debe mostrar de forma intuitiva si un recurso está activo, experimental o obsoleto.
- Los scores deben incluir siempre una etiqueta y una explicación breve: “confianza” para `catalogScore` y “riesgo” para `riskScore`; no deben diferenciarse únicamente por color.
- Un recurso sin escaneo debe mostrarse como “No evaluado”, nunca con score cero ni con apariencia de validación superada.

## 6. Requisitos de detalle

- La página de detalle debe priorizar la información más importante en la parte superior.
- Debe mantener una estructura consistente entre tipos de recurso.
- Debe evitar la saturación visual y priorizar secciones comprensibles.

## 7. Accesibilidad

El portal debe cumplir requisitos básicos de accesibilidad:

- Contraste suficiente.
- Semántica HTML correcta.
- Navegación por teclado.
- Etiquetas descriptivas en formularios y enlaces.
- Soporte para reducciones de movimiento.
- Textos alternativos en imágenes y recursos visuales.

## 8. Responsividad

- El diseño debe adaptarse a mobile, tablet y escritorio.
- Los filtros y el contenido deben reordenarse de forma clara sin perder utilidad.
- La navegación principal debe ser operable en pantallas pequeñas.

## 9. Requisitos de contenido visual

- El portal debe apoyar imágenes o iconos de recurso cuando estén disponibles.
- Los estados de validación y seguridad deben ser explícitos.
- El diseño debe reflejar credibilidad y confianza corporativa.
