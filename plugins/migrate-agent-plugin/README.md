# migrate-agent

Plugin de referencia para migrar extensiones de agentes al formato portable
**Agent Plugins v1.0.0** y para crear y evaluar Agent Skills.

## Capacidades

- Inventaría plugins existentes de Copilot, Codex, Claude, Cursor, Kiro y otros clientes.
- Clasifica cada artefacto como núcleo portable, extensión de cliente, capa de compatibilidad o metadato de distribución.
- Guía la creación de `plugin.json`, skills portables y configuraciones MCP.
- Conserva las capacidades específicas de cada cliente durante una migración incremental.
- Crea, valida, evalúa y mejora skills mediante un flujo iterativo.
- Incluye un agente de desarrollo Java y Spring Boot para GitHub Copilot.

## Componentes incluidos

| Componente | Ruta | Propósito |
| --- | --- | --- |
| Skill `migrate-agent-plugin` | `skills/migrate-agent-plugin/` | Migración guiada a Agent Plugins v1.0.0, con referencias y checklist de validación. |
| Skill `skill-creator` | `skills/skill-creator/` | Creación, evaluación, empaquetado y mejora de skills. |
| Agente `springboot_code_generator` | `com.github.copilot/agents/springboot_code_generator.agent.md` | Cambios Java y Spring Boot basados en las convenciones del repositorio. |
| Servidor MCP `deployment-api` | `mcp.json` | Ejemplo de configuración MCP remota mediante `streamable-http`. |

## Instalación

Desde el marketplace de este repositorio:

```text
copilot plugin install migrate-agent@engineering-ai-plugins
```

También puede copiarse el directorio completo a la ubicación de plugins del
cliente. Deben conservarse `plugin.json`, `skills/`, `mcp.json` y el directorio
de extensión `com.github.copilot/`.

## Uso

### Migrar un plugin

Solicita una auditoría o migración de un plugin existente. La skill
`migrate-agent-plugin` inventaría sus componentes, propone el destino de cada
artefacto y entrega un informe con las validaciones y riesgos pendientes.

### Crear o mejorar una skill

Solicita crear, evaluar u optimizar una skill. `skill-creator` puede preparar
casos de prueba, ejecutar evaluaciones, comparar resultados y empaquetar la
versión final.

### Desarrollar con Spring Boot

En GitHub Copilot, selecciona el agente `springboot_code_generator` para
implementar cambios Java y Spring Boot coherentes con el proyecto.

## Compatibilidad

- Las skills siguen la convención Agent Skills y forman parte del núcleo portable.
- El agente Spring Boot se distribuye mediante la extensión específica `com.github.copilot`.
- La configuración MCP sigue el esquema Agent Plugins v1.0.0.

## Consideraciones

- `deployment-api` utiliza `https://deploy.example.com/mcp`; es una configuración
  demostrativa y debe sustituirse por un endpoint real antes de utilizarla.
- Las migraciones deben validarse de forma independiente en cada cliente destino.
- Las extensiones de cliente no se convierten automáticamente en componentes portables.

## Validación

El workflow `Validate Agent Plugins` comprueba el manifiesto, la estructura de
skills, el esquema y la seguridad MCP, la contención de rutas, la ausencia de
secretos y la coherencia con el marketplace. El último resultado se muestra en
la pestaña **Análisis** de la ficha del plugin.

## Licencia

MIT
