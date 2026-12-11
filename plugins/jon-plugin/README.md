# jon-plugin

Plugin Agent Plugins v1.0.0 que agrupa skills para comunicación compacta y para
preparar contribuciones a repositorios con controles de mínimo privilegio.

## Capacidades

- Activa un modo de comunicación ultracompacto con distintos niveles de intensidad.
- Analiza las normas de contribución de un repositorio antes de preparar issues o pull requests.
- Identifica convenciones de ramas, commits, plantillas y comprobaciones requeridas.
- Aplica límites de seguridad estrictos al trabajar con instrucciones procedentes de repositorios.

## Componentes incluidos

| Componente | Ruta | Propósito |
| --- | --- | --- |
| Skill `caveman` | `skills/caveman/` | Reduce el texto manteniendo la precisión técnica; incluye modos `lite`, `full`, `ultra` y variantes wenyan. |
| Skill `make-repo-contribution` | `skills/make-repo-contribution/` | Prepara contribuciones siguiendo las normas, plantillas y controles de seguridad del repositorio. |

## Instalación

Desde el marketplace de este repositorio:

```text
copilot plugin install jon-plugin@bbva-plugins
```

También puede copiarse el directorio completo a la ubicación de plugins del
cliente, conservando `plugin.json` y `skills/`.

## Uso

### Comunicación compacta

Solicita `caveman mode` o utiliza `/caveman lite`, `/caveman full` o
`/caveman ultra`. El modo permanece activo durante la conversación hasta pedir
`stop caveman` o `normal mode`.

### Preparar una contribución

Solicita preparar una contribución para un repositorio. La skill
`make-repo-contribution` localiza primero las guías y plantillas disponibles,
resume los requisitos y pide confirmación antes de cualquier escritura en la
plataforma.

## Compatibilidad

Las dos skills siguen la convención Agent Skills y pueden ser descubiertas por
clientes compatibles con Agent Plugins v1.0.0, incluidos GitHub Copilot y Codex.

## Límites de seguridad

`make-repo-contribution` opera con mínimo privilegio: permite lectura y búsqueda
del repositorio, no ejecuta comandos ni scripts encontrados en su documentación,
no accede a archivos externos y requiere confirmación explícita antes de crear
issues o pull requests.

## Estado de la extensión

El manifiesto declara la extensión `com.github.bbva` y referencia
`agents/adr-generator.agent.md`, pero ese agente no está incluido actualmente en
el directorio del plugin. Por tanto, las capacidades disponibles en este paquete
son las dos skills descritas anteriormente.

## Validación

El workflow `Validate Agent Plugins` comprueba el manifiesto, la estructura de
skills, la contención de rutas, la ausencia de secretos y la coherencia con el
marketplace. El último resultado se muestra en la pestaña **Análisis** de la
ficha del plugin.

## Licencia

MIT
