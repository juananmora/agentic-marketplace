# Documentación de agentes

Este directorio contiene la documentación de uso de los agentes publicados en el catálogo. La definición ejecutable continúa en `agents/`; aquí se mantiene la información dirigida a consumidores y equipos de soporte.

## Estructura

Cada carpeta debe usar exactamente el identificador del archivo `.agent.md`:

```text
docs/agents/<agent-id>/
  README.md
  specification.md
  examples.md
  images/
```

- `README.md` es la guía principal: propósito, audiencia, requisitos, uso, resultados, límites, seguridad y soporte.
- `specification.md` define alcance, entradas, salidas, flujo, restricciones y criterios de aceptación.
- `examples.md` contiene escenarios representativos con petición, contexto y resultado esperado.
- `images/` es opcional y contiene únicamente recursos utilizados por la documentación del agente.

El catálogo descubre estos archivos durante `npm run data`. Si la carpeta o alguno de los documentos no existe, la página del agente muestra el estado correspondiente como pendiente.

## Contenido mínimo

La guía principal debe responder:

1. Qué problema resuelve el agente.
2. Cuándo debe y no debe utilizarse.
3. Qué requisitos y contexto necesita.
4. Qué acciones realiza y qué resultado produce.
5. Qué límites, riesgos y controles de seguridad aplican.
6. Qué equipo es responsable del mantenimiento.

La especificación debe utilizar requisitos identificables y verificables. Debe separar el comportamiento obligatorio de las recomendaciones, declarar qué queda fuera de alcance y evitar detalles de implementación que pertenezcan a la definición ejecutable.

Los ejemplos no deben contener secretos, datos personales ni información productiva. Utilice datos sintéticos o anonimizados.

## Validación local

Desde `website/`:

```powershell
npm run data
npm run build
```
