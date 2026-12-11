# 07. Carga y publicación de recursos

```mermaid
flowchart TD
  A["Crear recurso"] --> B["Añadir metadata"]
  B --> C["Ejecutar generador"]
  C --> D["Validar"]
  D --> E["Revisar portal"]
  E --> F["Publicar"]
```

## 1. Flujo de incorporación de un recurso

El proceso para añadir un nuevo recurso debe ser:

1. Crear o actualizar el recurso en el repositorio.
2. Añadir o ajustar metadata de gobierno si aplica.
3. Confirmar la estructura esperada de carpetas o manifiestos.
4. Ejecutar el generador de datos.
5. Validar el recurso mediante los workflows.
6. Revisar la vista del portal y corregir cualquier problema.
7. Publicar o integrar el cambio en la rama principal.

## 2. Reglas para agentes

- Deben incluir una descripción clara y un nombre comprensible.
- Deben señalar su entorno de ejecución.
- Deben estar vinculados a documentación o ejemplos si es posible.
- Deben incluir metadata mínima para catalogación.
- No deben declarar manualmente como definitivo un score calculado por un workflow; el scanner debe producirlo y versionarlo.

## 3. Reglas para skills

- Deben existir en una ruta reconocible por el generador.
- Deben incluir un `SKILL.md` principal.
- Deben referenciar documentación adicional si es relevante.
- Deben exponer la puntuación y el estado de seguridad generados por el workflow cuando exista una evaluación vigente.

## 4. Reglas para plugins

- Deben incluir un `plugin.json` válido.
- Deben declarar correctamente las skills y MCP asociados.
- Deben respetar el esquema de validación del repositorio.
- Deben mostrar claramente si hay fallos de validación.
- Deben reflejar los hallazgos de sus skills o MCP asociados según las reglas de agregación definidas por el validador.

## 5. Reglas para servidores MCP

- Deben especificarse con un formato claro y compatible.
- Deben incluir transporte y endpoint o comando.
- Deben tener una relación explicita con el plugin padre.

## 6. Proceso de publicación

El portal debe publicarse automáticamente cuando:

- Se aprueba un cambio en la rama principal.
- La generación de datos y las validaciones completan con éxito.
- El sitio compila sin errores.
- Los archivos de scoring y vulnerabilidades están actualizados o el workflow confirma que no existen cambios materiales.

## 7. Reglas de rollback o corrección

- Si una publicación falla, debe quedar documentada y no debe publicarse una versión incompleta.
- Si un recurso introduce un error en el portal, debe poder corregirse mediante un cambio en el repositorio.
- Debe existir una ruta de revisión para cambios conflictivos o sensibles.
