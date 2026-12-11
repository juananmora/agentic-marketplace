# EP-01 · Catálogo normalizado

## Objetivo

Descubrir y normalizar agentes, skills, plugins y servidores MCP desde Git para que todas las capacidades del portal consuman una fuente consistente.

**Outcome:** cada recurso soportado dispone de ID estable, metadata, relaciones y estados explícitos.  
**Prioridad:** Must.  
**Entrega:** MVP.  
**Dependencias:** ninguna.  
**Habilita:** EP-02 a EP-07.

**Hipótesis de valor:** si el repositorio se transforma en contratos estables y reproducibles, los equipos podrán construir navegación, seguridad y gobierno sin reconciliaciones manuales.  
**Métricas de éxito:** 100 % de recursos soportados descubiertos; 0 IDs duplicados; 0 relaciones rotas; 0 diferencias materiales en una segunda ejecución idéntica.  
**Alcance:** descubrimiento, identidad, normalización, relaciones, metadata de gobierno y semántica de fechas.  
**Fuera de alcance:** edición de recursos desde el portal y ejecución interactiva.  
**Riesgos:** colisiones de IDs, fuentes incompletas, inferencias no trazables y cambios de contrato incompatibles.

## HU-01 · Descubrir recursos automáticamente

**Como** contribuidor  
**Quiero** que un recurso añadido en una ruta soportada se descubra automáticamente  
**Para** incorporarlo sin editar manualmente el portal.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: EN-01 y EN-02.
- Trazabilidad: CU-08; CA-01, CA-02; CP-01, CP-02; [Requisitos funcionales, secciones 1 y 5](../../02-requisitos-funcionales.md); [Modelo de datos, secciones 1 a 12](../../03-modelo-de-datos-y-contenido.md); [Carga y publicación, secciones 1 a 5](../../07-carga-y-publicacion-de-recursos.md).

Criterios de aceptación:

1. Dado un agente, skill, plugin o MCP en una ruta soportada, cuando se ejecuta el generador, entonces el recurso aparece en el inventario del tipo correcto.
2. Cada recurso obtiene un ID estable que no cambia entre ejecuciones equivalentes.
3. Un recurso incompleto no se presenta como válido: sus campos desconocidos quedan como `pending`, `unknown` o `null` según el contrato.
4. Un tipo o ruta no soportados producen un diagnóstico identificable y no corrompen el inventario.

**Pruebas:** CP-01 y CP-02; integración del generador con fixtures de los cuatro tipos; prueba negativa de ruta no soportada.  
**Fuera de alcance:** creación o modificación del recurso desde la UI.  
**DoD específico:** fixtures válidos e incompletos pasan en CI; el inventario generado valida contra el esquema; la ejecución repetida conserva IDs; la evidencia queda enlazada al PR.

## HU-02 · Normalizar contratos y relaciones

**Como** mantenedor  
**Quiero** contratos de datos normalizados  
**Para** reutilizar los mismos datos en todas las vistas y automatizaciones.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-01, EN-01 y SP-03.
- Trazabilidad: CA-02, CA-09; CP-06; [Modelo de datos, secciones 2 a 12](../../03-modelo-de-datos-y-contenido.md); [Requisitos no funcionales y seguridad, secciones 2 y 3](../../05-requisitos-no-funcionales-y-seguridad.md).

Criterios de aceptación:

1. Rutas, fechas, enumeraciones y valores ausentes cumplen el esquema versionado.
2. Las relaciones plugin-skill-MCP se resuelven por IDs existentes y las referencias rotas generan error de validación.
3. Entradas equivalentes generan orden y contenido materialmente idénticos.
4. Los datos no confiables se serializan sin permitir contenido ejecutable o marcado inseguro.

**Pruebas:** unitarias de normalización; integración de relaciones; snapshot de salida; casos de referencia rota y contenido hostil.  
**Fuera de alcance:** migrar consumidores externos no inventariados.  
**DoD específico:** esquema versionado publicado; referencias rotas bloquean CI; snapshots son deterministas; compatibilidad o migración queda documentada.

## HU-03 · Exponer metadata de gobierno

**Como** Product Owner  
**Quiero** conocer versión, responsabilidad y madurez de cada recurso  
**Para** tomar decisiones de catálogo y mantenimiento.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-01, HU-02 y SP-03.
- Trazabilidad: CU-07; CA-02, CA-05; CP-05, CP-07; [Requisitos funcionales, sección 6](../../02-requisitos-funcionales.md); [Modelo de datos, secciones 8 a 10](../../03-modelo-de-datos-y-contenido.md).

Criterios de aceptación:

1. Cada recurso expone versión, owner, arquitectura, fase SDLC, audiencia, estado y entorno cuando la fuente los proporciona.
2. Los valores inferidos se distinguen de los declarados y conservan su procedencia.
3. La versión cumple SemVer o se marca explícitamente como estimada.
4. `updatedAt` representa un cambio funcional y no cambia por un escaneo sin modificaciones materiales.

**Pruebas:** CP-05 y CP-07; unitarias de precedencia de fuentes, SemVer y cálculo de `updatedAt`.  
**Fuera de alcance:** workflow de aprobación organizativa del owner.  
**DoD específico:** metadata obligatoria validada; procedencia visible para valores inferidos; fechas reproducibles; estados experimental y obsoleto demostrados.

## Criterio de cierre de la épica

- Los cuatro tipos de recurso se generan con contratos válidos.
- No existen IDs duplicados ni relaciones rotas en el corpus de aceptación.
- Dos ejecuciones con la misma entrada no producen diferencias materiales.
- HU-01 a HU-03 cumplen su DoD y el Product Owner acepta el inventario normalizado.
- Las métricas de éxito se publican como evidencia de CI.
