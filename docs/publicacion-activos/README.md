# Publicación de activos desde repositorios de origen

## 1. Propósito

Esta guía define cómo desarrollar agentes, skills, plugins, servidores MCP y futuros tipos de activo en repositorios independientes y cómo promover versiones aprobadas al repositorio de publicación de **SDLC Engineering AI**.

El objetivo es separar dos responsabilidades:

- Los **repositorios de origen** gestionan el ciclo de vida completo del activo: diseño, implementación, pruebas, evaluación, revisión y release.
- El **repositorio de publicación** recibe versiones inmutables, aplica los controles de aceptación del catálogo, descubre los activos y publica el portal.

La incorporación al catálogo siempre se realiza mediante pull request. Ningún repositorio de origen debe escribir directamente en la rama principal del repositorio de publicación.

> Esta guía describe el modelo objetivo. El repositorio de publicación ya descubre contenido local, pero todavía se deben implementar el contrato de promoción y los workflows entre repositorios descritos aquí.

## 2. Principios

1. **Una fuente de verdad por activo.** El contenido se desarrolla en un único repositorio de origen. La copia del catálogo es una versión promovida, no una segunda línea de desarrollo.
2. **Promoción, no sincronización bidireccional.** Los cambios viajan desde origen hacia publicación. No se editan en el catálogo para devolverlos posteriormente al origen.
3. **Versiones inmutables.** Cada promoción identifica un tag, un commit y una versión. Nunca se publica contenido obtenido de una rama móvil sin fijar su commit.
4. **Pull request obligatorio.** Toda alta, actualización o baja queda visible y revisable antes de llegar a `main`.
5. **Validación en dos niveles.** El origen valida la calidad funcional; el catálogo verifica estructura, gobierno, seguridad y compatibilidad antes de publicar.
6. **Procedencia verificable.** Cada activo conserva repositorio, ruta, commit, versión, checksum y fecha de promoción.
7. **Mínimo privilegio.** La automatización usa una GitHub App o una credencial técnica con acceso exclusivo a las operaciones necesarias.
8. **Idempotencia.** Promover dos veces el mismo paquete no crea una nueva PR ni cambios artificiales.
9. **Extensibilidad.** El proceso depende de un manifiesto común y adaptadores por tipo, no de una lista cerrada de agentes, skills, plugins o MCP.
10. **Publicación atómica.** Si falla una validación, generación o compilación, no se publica contenido parcial.

## 3. Arquitectura de repositorios

```mermaid
flowchart LR
  subgraph Origin[Repositorios de origen]
    A[Repositorio de agentes]
    S[Repositorio de skills]
    P[Repositorio de plugins]
    F[Repositorios de futuros activos]
  end

  A --> R[Release inmutable]
  S --> R
  P --> R
  F --> R
  R --> M[Manifiesto y paquete]
  M --> PR[Pull request de promoción]
  PR --> V[Validación del catálogo]
  V --> C[Descubrimiento y generación]
  C --> D[GitHub Pages]
```

### 3.1 Repositorios de origen

Puede existir un repositorio por familia, dominio o producto. Algunos ejemplos son:

- `ai-assets-agents`: agentes compartidos de Copilot y Codex.
- `ai-assets-skills`: skills independientes y sus evaluaciones.
- `ai-assets-plugins`: plugins y MCP empaquetados.
- `payments-ai-assets`: activos propiedad de un dominio concreto.

No es obligatorio utilizar un repositorio por tipo. Un repositorio puede contener varios tipos si comparten propietario y ciclo de release. Lo obligatorio es que cada activo tenga un solo origen canónico.

Cada repositorio de origen es responsable de:

- Mantener el contenido editable y su historial completo.
- Definir propietarios mediante `CODEOWNERS`.
- Ejecutar pruebas unitarias, de integración y evaluaciones específicas.
- Detectar secretos y dependencias vulnerables.
- Validar formatos y manifiestos.
- Aplicar Semantic Versioning.
- Generar un paquete de promoción reproducible.
- Crear un release o tag inmutable.
- Solicitar la promoción al catálogo.

### 3.2 Repositorio de publicación

Este repositorio es responsable de:

- Mantener el contrato y los esquemas admitidos.
- Recibir paquetes únicamente desde repositorios autorizados.
- Verificar procedencia, checksums y versión.
- Materializar los activos en las rutas que reconoce el generador.
- Gestionar la metadata de gobierno y los resultados oficiales del catálogo.
- Repetir los controles de seguridad necesarios desde una frontera de confianza independiente.
- Generar los JSON consumidos por el portal.
- Construir y desplegar GitHub Pages.
- Conservar el historial de altas, actualizaciones, bajas y rollback.

El repositorio de publicación no sustituye los mecanismos de distribución de Copilot, Codex u otros clientes. Publicar en el catálogo hace visible una versión aprobada, pero no implica instalarla automáticamente en los equipos consumidores.

## 4. Estados de un activo

| Estado | Ubicación | Significado |
| --- | --- | --- |
| `draft` | Origen | Desarrollo todavía no candidato a publicación. |
| `candidate` | Origen | Cumple controles del origen y puede generar un paquete. |
| `promoting` | PR del catálogo | Está siendo validado por el repositorio de publicación. |
| `active` | `main` del catálogo | Es la versión visible y recomendada. |
| `experimental` | Catálogo | Es visible, pero su adopción requiere cautela. |
| `deprecated` | Catálogo | Sigue visible durante la transición, pero no debe adoptarse en nuevos casos. |
| `withdrawn` | Historial Git | Ha sido retirado del catálogo activo por seguridad, cumplimiento o fin de vida. |

Una release del origen no se considera publicada hasta que su PR haya sido integrada en el repositorio de publicación y el despliegue haya terminado correctamente.

## 5. Contrato común de un activo

Todos los tipos deben describirse mediante un registro común. Los campos específicos se incluyen bajo `spec`.

```yaml
apiVersion: forge.bbva.com/v1alpha1
kind: Agent
metadata:
  id: apx-code-generator
  name: APX Code Generator
  version: 1.3.0
  status: active
  owner: team-apx
  description: Genera componentes siguiendo los patrones APX aprobados.
  labels:
    architecture: APX
    sdlcPhase: Construcción
spec:
  environments:
    - Copilot
    - Codex
  entries:
    - format: copilot-agent
      path: agents/apx_code_generator.agent.md
    - format: codex-agent
      path: .codex/agents/apx-code-generator.toml
  documentationPath: docs/agents/apx-code-generator
```

### 5.1 Campos comunes obligatorios

| Campo | Descripción |
| --- | --- |
| `apiVersion` | Versión del contrato de promoción. Permite evolucionarlo sin romper paquetes anteriores. |
| `kind` | Tipo lógico del activo. Inicialmente `Agent`, `Skill`, `Plugin` o `McpServer`. |
| `metadata.id` | Identificador estable y único dentro del catálogo. No debe depender del nombre visible. |
| `metadata.name` | Nombre legible. |
| `metadata.version` | Versión Semantic Versioning del activo. |
| `metadata.status` | Estado solicitado para el catálogo. |
| `metadata.owner` | Equipo responsable y contactable. |
| `metadata.description` | Descripción breve de propósito y uso. |
| `spec.entries` | Archivos o directorios que forman el activo. |

### 5.2 Extensión a nuevos tipos

Para añadir un nuevo tipo no se modifica el flujo entre repositorios. Se debe:

1. Registrar un nuevo valor de `kind`.
2. Versionar su esquema bajo `schemas/<apiVersion>/<kind>.schema.json`.
3. Implementar un adaptador de materialización en el catálogo.
4. Definir sus rutas de descubrimiento.
5. Añadir validadores y pruebas del nuevo tipo.
6. Actualizar el portal para representarlo.

El manifiesto de release, la autenticación, la creación de PR y la trazabilidad permanecen iguales.

## 6. Estructura recomendada en un repositorio de origen

```text
repository-root/
├── assets/
│   ├── agents/
│   │   └── apx-code-generator/
│   │       ├── asset.yaml
│   │       ├── copilot.agent.md
│   │       ├── codex.toml
│   │       ├── README.md
│   │       ├── specification.md
│   │       ├── examples.md
│   │       └── tests/
│   ├── skills/
│   │   └── review-openapi/
│   │       ├── asset.yaml
│   │       ├── SKILL.md
│   │       ├── references/
│   │       ├── scripts/
│   │       └── tests/
│   └── plugins/
│       └── api-governance/
│           ├── asset.yaml
│           ├── plugin.json
│           ├── skills/
│           ├── agents/
│           └── mcp.json
├── schemas/
├── scripts/
├── .github/workflows/
├── CODEOWNERS
└── README.md
```

Esta estructura de desarrollo no tiene que coincidir con la estructura final del catálogo. El empaquetador del origen convierte el contenido al formato de intercambio y el importador del catálogo lo materializa en las rutas publicables.

## 7. Paquete de promoción

Cada release genera un archivo, por ejemplo `forge-assets-1.4.0.tar.gz` o `forge-assets-1.4.0.zip`, con esta estructura:

```text
package/
├── release-manifest.json
├── resources/
│   ├── apx-code-generator/
│   │   ├── asset.yaml
│   │   └── content/
│   └── review-openapi/
│       ├── asset.yaml
│       └── content/
└── attestations/
    ├── checksums.sha256
    ├── tests.json
    └── security.json
```

### 7.1 Manifiesto de release

```json
{
  "schemaVersion": 1,
  "release": "assets-v1.4.0",
  "source": {
    "repository": "bbva/ai-assets-agents",
    "commit": "0123456789abcdef0123456789abcdef01234567",
    "ref": "refs/tags/assets-v1.4.0"
  },
  "resources": [
    {
      "kind": "Agent",
      "id": "apx-code-generator",
      "version": "1.3.0",
      "descriptor": "resources/apx-code-generator/asset.yaml",
      "content": "resources/apx-code-generator/content",
      "sha256": "<sha256-del-contenido-normalizado>"
    }
  ]
}
```

El manifiesto no debe depender de `generatedAt` para decidir si existe un cambio material. Dos paquetes creados desde el mismo commit y contenido deben producir los mismos checksums.

### 7.2 Evidencias y resultados calculados

Las evidencias del origen sirven para revisar la promoción, pero no sustituyen los resultados oficiales del catálogo. En particular:

- El origen adjunta resultados de tests y análisis de seguridad.
- El catálogo verifica el paquete y puede repetir los escaneos.
- `catalogScore`, `riskScore`, `severity` y `validationStatus` publicados son calculados o aceptados por los workflows del catálogo.
- Las credenciales, prompts sensibles, datos productivos y valores detectados como secretos nunca se incluyen en informes ni artefactos.

## 8. Materialización en el repositorio de publicación

El importador transforma el paquete a las rutas que actualmente reconoce el generador:

| Tipo | Contenido de origen | Ruta materializada |
| --- | --- | --- |
| Agente Copilot | Entrada `copilot-agent` | `agents/<id>.agent.md` |
| Agente Codex | Entrada `codex-agent` | `.codex/agents/<id>.toml` |
| Documentación de agente | Directorio documental | `docs/agents/<id>/` |
| Skill independiente | Directorio con `SKILL.md` | `skills/<id>/` |
| Plugin | Paquete con `plugin.json` | `plugins/<id>/` |
| Skill de plugin | Contenido incluido en el plugin | `plugins/<plugin>/skills/<id>/` |
| MCP de plugin | `mcp.json` | `plugins/<plugin>/mcp.json` |

Las rutas deben calcularse desde el descriptor y nunca concatenarse sin validación. El importador debe rechazar rutas absolutas, `..`, enlaces simbólicos que escapen del destino y archivos que no estén declarados.

### 8.1 Directorios gestionados

Para impedir que la automatización borre contenido de otro origen, el catálogo debe mantener un índice, por ejemplo:

```text
.forge/
├── sources.json
└── locks/
    ├── bbva--ai-assets-agents.json
    └── bbva--ai-assets-skills.json
```

Cada lock registra qué archivos pertenecen a una fuente:

```json
{
  "sourceRepository": "bbva/ai-assets-agents",
  "sourceCommit": "0123456789abcdef0123456789abcdef01234567",
  "sourceRelease": "assets-v1.4.0",
  "managedFiles": [
    "agents/apx_code_generator.agent.md",
    ".codex/agents/apx-code-generator.toml",
    "docs/agents/apx-code-generator/README.md"
  ]
}
```

Un origen solo puede crear, modificar o eliminar archivos registrados a su nombre. Un conflicto de propiedad debe bloquear la promoción.

### 8.2 Metadata de gobierno

El modelo inicial puede seguir consolidando la metadata en `website/data/resource-metadata.json`, pero el importador debe generarla o actualizarla desde los descriptores declarativos. Los campos calculados por el catálogo no deben ser sobrescritos por el origen.

Conviene distinguir:

- **Declarado por origen:** nombre, versión, owner, entornos, audiencia y documentación.
- **Asignado por gobierno:** arquitectura autorizada, clasificación, nivel y estado de aprobación.
- **Calculado por workflows:** scores, severidad, hallazgos, fechas de escaneo y estado de validación.
- **Procedencia:** repositorio, ruta, commit, tag, checksum y fecha de promoción.

## 9. Flujo de promoción completo

```mermaid
sequenceDiagram
  participant Dev as Equipo del activo
  participant Origin as Repositorio de origen
  participant CI as CI de origen
  participant Catalog as Repositorio de publicación
  participant Review as Revisores del catálogo
  participant Pages as Portal

  Dev->>Origin: Pull request del activo
  Origin->>CI: Tests, evaluación y seguridad
  CI-->>Origin: Candidato aprobado
  Dev->>Origin: Tag o release
  Origin->>CI: Empaquetar y solicitar promoción
  CI->>Catalog: repository_dispatch
  Catalog->>Catalog: Descargar y verificar paquete
  Catalog->>Catalog: Crear rama y PR de promoción
  Catalog->>Catalog: Validar, generar y compilar
  Review->>Catalog: Aprobar y fusionar PR
  Catalog->>Pages: Desplegar desde main
  Pages-->>Dev: Versión publicada
```

### 9.1 Desarrollo y release en el origen

1. Crear una rama de trabajo.
2. Modificar el activo, descriptor, documentación y pruebas.
3. Abrir una PR en el repositorio de origen.
4. Ejecutar validaciones y obtener las aprobaciones de `CODEOWNERS`.
5. Fusionar la PR.
6. Calcular la nueva versión de cada activo modificado.
7. Crear un tag firmado o protegido.
8. Generar el paquete desde el commit exacto del tag.
9. Publicar el paquete como asset de una GitHub Release.
10. Enviar una solicitud de promoción al repositorio de publicación.

### 9.2 Recepción en el catálogo

1. Validar que el repositorio de origen está autorizado.
2. Validar formato de repositorio, tag y commit.
3. Descargar el paquete mediante API autenticada.
4. Comprobar checksum, esquema y correspondencia entre tag y commit.
5. Comparar con el lock actualmente publicado.
6. Finalizar sin cambios si el contenido ya está promovido.
7. Materializar altas, modificaciones y bajas en una rama nueva.
8. Actualizar metadata y lock de procedencia.
9. Ejecutar validaciones del catálogo.
10. Crear o actualizar una PR de promoción.

### 9.3 Revisión y publicación

La PR debe mostrar claramente:

- Repositorio, release y commit de origen.
- Activos añadidos, modificados, deprecados o eliminados.
- Cambios de versión.
- Resultados de validación del origen y del catálogo.
- Cambios en permisos, herramientas, endpoints o dependencias.
- Riesgos conocidos y plan de rollback.

Después del merge, `deploy-website.yml` regenera los datos, construye el portal y publica GitHub Pages. La promoción solo termina cuando el job de despliegue es correcto.

## 10. Creación automática de la PR

Existen dos modelos posibles.

### 10.1 Modelo recomendado: el catálogo crea su propia PR

El repositorio de origen notifica una release mediante `repository_dispatch`. El repositorio de publicación descarga el paquete y crea la PR usando su propio workflow.

Ventajas:

- El origen no necesita permiso de escritura sobre el contenido del catálogo.
- Las reglas de importación viven en un único lugar.
- El catálogo controla nombres de rama, deduplicación, validación y limpieza.
- Es más sencillo revocar un repositorio de origen.

#### Workflow del repositorio de origen

El siguiente ejemplo se ejecuta al publicar una release. Los nombres de organización, repositorio y secretos son ilustrativos.

```yaml
name: Promote assets to catalog

on:
  release:
    types: [published]

permissions:
  contents: read

jobs:
  notify-catalog:
    runs-on: ubuntu-latest
    steps:
      - name: Create GitHub App token
        id: app-token
        uses: actions/create-github-app-token@<commit-inmutable>
        with:
          app-id: ${{ vars.FORGE_PROMOTER_APP_ID }}
          private-key: ${{ secrets.FORGE_PROMOTER_PRIVATE_KEY }}
          owner: bbva
          repositories: .github-private

      - name: Request promotion
        env:
          GH_TOKEN: ${{ steps.app-token.outputs.token }}
          CATALOG_REPOSITORY: bbva/.github-private
          SOURCE_REPOSITORY: ${{ github.repository }}
          SOURCE_TAG: ${{ github.event.release.tag_name }}
          SOURCE_COMMIT: ${{ github.sha }}
          RELEASE_ASSET: forge-assets-${{ github.event.release.tag_name }}.tar.gz
        run: |
          gh api --method POST "repos/${CATALOG_REPOSITORY}/dispatches" \
            --field event_type=asset-release \
            --field "client_payload[source_repository]=${SOURCE_REPOSITORY}" \
            --field "client_payload[source_tag]=${SOURCE_TAG}" \
            --field "client_payload[source_commit]=${SOURCE_COMMIT}" \
            --field "client_payload[release_asset]=${RELEASE_ASSET}"
```

El workflow real debe fijar las actions por SHA y utilizar un commit obtenido del tag, no asumir que cualquier valor de `github.sha` representa el commit final de la release.

#### Workflow del repositorio de publicación

```yaml
name: Import promoted assets

on:
  repository_dispatch:
    types: [asset-release]
  workflow_dispatch:
    inputs:
      source_repository:
        description: Repositorio owner/name autorizado
        required: true
      source_tag:
        description: Tag inmutable que se desea promover
        required: true
      release_asset:
        description: Nombre del paquete de promoción
        required: true

permissions:
  contents: write
  pull-requests: write

concurrency:
  group: promote-${{ github.event.client_payload.source_repository || inputs.source_repository }}
  cancel-in-progress: false

jobs:
  import:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout catalog
        uses: actions/checkout@<commit-inmutable>
        with:
          fetch-depth: 0

      - name: Resolve request
        id: request
        env:
          EVENT_NAME: ${{ github.event_name }}
          EVENT_REPOSITORY: ${{ github.event.client_payload.source_repository }}
          EVENT_TAG: ${{ github.event.client_payload.source_tag }}
          EVENT_ASSET: ${{ github.event.client_payload.release_asset }}
          INPUT_REPOSITORY: ${{ inputs.source_repository }}
          INPUT_TAG: ${{ inputs.source_tag }}
          INPUT_ASSET: ${{ inputs.release_asset }}
        run: ./scripts/resolve-promotion-request.sh

      - name: Verify authorized source
        run: ./scripts/check-authorized-source.sh "${{ steps.request.outputs.repository }}"

      - name: Download and verify release
        run: ./scripts/download-promotion.sh

      - name: Import package
        run: ./scripts/import-assets.sh

      - name: Validate generated catalog
        working-directory: website
        run: |
          npm ci
          npm run data
          npm run build

      - name: Create or update promotion PR
        env:
          GH_TOKEN: ${{ github.token }}
        run: ./scripts/create-promotion-pr.sh
```

Los scripts son interfaces propuestas; deben implementarse antes de activar este workflow. Es preferible escribir el importador en Node.js o Python con parsers JSON/YAML y validación de esquemas, no mediante sustituciones de texto en shell.

> Según la configuración de la organización, una PR creada con `GITHUB_TOKEN` puede no iniciar otros workflows. En ese caso, use el token de una GitHub App instalada también en el repositorio de publicación o encadene explícitamente un workflow reutilizable de validación.

### 10.2 Modelo alternativo: el origen crea la PR

El origen puede descargar el catálogo, crear una rama, copiar el paquete y abrir la PR. Este modelo requiere conceder a cada origen permiso de escritura sobre el repositorio de publicación y duplicar o compartir la lógica del importador.

Solo se recomienda cuando la plataforma no permite `repository_dispatch` y existe una GitHub App central que limita estrictamente repositorios y permisos.

En ambos modelos:

- La rama debe seguir un patrón como `promote/<source>/<release>`.
- La PR debe actualizarse si ya existe para esa release.
- No se debe utilizar `--admin` para evitar protecciones.
- No se debe habilitar auto-merge salvo que gobierno, seguridad y propietarios lo hayan aprobado expresamente.

## 11. Plantilla de la PR de promoción

```markdown
## Promoción de activos

- **Origen:** `bbva/ai-assets-agents`
- **Release:** `assets-v1.4.0`
- **Commit:** `0123456789abcdef0123456789abcdef01234567`
- **Manifiesto:** `release-manifest.json` validado

## Cambios

| Operación | Tipo | Activo | Versión anterior | Versión propuesta |
| --- | --- | --- | --- | --- |
| Actualizar | Agent | apx-code-generator | 1.2.0 | 1.3.0 |

## Evidencias

- [ ] Checksum del paquete verificado.
- [ ] Esquemas y rutas validados.
- [ ] Pruebas del origen correctas.
- [ ] Validaciones del catálogo correctas.
- [ ] Escaneo de secretos y seguridad correcto.
- [ ] `npm run data` correcto.
- [ ] `npm run build` correcto.
- [ ] Cambios sensibles revisados por CODEOWNERS.

## Riesgos y rollback

Describir permisos, herramientas, endpoints o cambios de comportamiento relevantes.
El rollback restaura la última release aprobada: `<release-anterior>`.
```

## 12. Alta, actualización, baja y rollback

### 12.1 Alta

Una alta debe incluir descriptor, contenido, documentación mínima, owner, versión inicial y evidencias. El catálogo rechaza identificadores que ya pertenezcan a otro origen.

### 12.2 Actualización

Una actualización debe incrementar la versión de acuerdo con Semantic Versioning:

- `PATCH`: corrección compatible sin cambio del contrato público.
- `MINOR`: nueva capacidad compatible.
- `MAJOR`: cambio incompatible, permisos sustancialmente nuevos o ruptura del contrato.

El importador debe rechazar una versión inferior a la publicada, excepto en un procedimiento de rollback autorizado.

### 12.3 Deprecación

La deprecación conserva el activo en el catálogo con `status: deprecated`, motivo, fecha objetivo de retirada y alternativa recomendada. Debe publicarse antes de eliminar el activo siempre que el riesgo permita un periodo de transición.

### 12.4 Baja

Una baja se declara en el manifiesto o se detecta comparando el paquete completo con el lock anterior. No debe inferirse de un paquete parcial sin una declaración explícita.

La PR debe enumerar todos los archivos que se eliminarán. El importador solo puede borrar archivos gestionados por el mismo repositorio de origen.

### 12.5 Rollback

El rollback recomendado consiste en promover de nuevo el contenido de la última release aprobada mediante una PR específica. El manifiesto debe indicar `operation: rollback` y la versión afectada. No se debe reescribir la historia de `main` ni utilizar `git reset --hard` sobre el repositorio compartido.

Para una retirada urgente por seguridad:

1. Marcar o retirar el activo mediante una PR de emergencia.
2. Bloquear su distribución por los mecanismos del cliente cuando existan.
3. Publicar el catálogo sin el activo o con estado `withdrawn`.
4. Abrir la investigación y conservar evidencias sin secretos.
5. Corregir en el repositorio de origen y publicar una nueva versión.

## 13. Seguridad y permisos

### 13.1 GitHub App recomendada

Crear una GitHub App técnica, por ejemplo `forge-asset-promoter`, con instalación limitada a repositorios autorizados.

Permisos orientativos:

| Recurso | Origen | Publicación |
| --- | --- | --- |
| Contents | `read` | `write` solo para la rama de promoción |
| Actions | Sin permiso o `read` | `read` si debe comprobar ejecuciones |
| Pull requests | Sin permiso | `write` |
| Metadata | `read` | `read` |
| Issues | Sin permiso | Sin permiso |
| Administration | Sin permiso | Sin permiso |

La clave privada se almacena como secreto de organización o repositorio, nunca en Git. Deben configurarse rotación, auditoría y un responsable técnico de la App.

### 13.2 Frontera de confianza

Todo paquete de origen se trata como entrada no confiable:

- No ejecutar scripts incluidos en el paquete durante la importación.
- No interpolar valores del manifiesto directamente en comandos shell.
- Validar JSON/YAML contra esquemas cerrados.
- Extraer archivos en un directorio temporal y prevenir Zip Slip.
- Rechazar enlaces simbólicos y rutas fuera del directorio esperado.
- Limitar tamaño total, número de archivos y tamaño por archivo.
- Validar codificación y extensiones permitidas.
- Escanear secretos antes de crear la PR.
- Escapar contenido al construir títulos, cuerpos y logs.
- Fijar actions y dependencias críticas a commits inmutables.

### 13.3 Protección de ramas

La rama principal del catálogo debe exigir:

- Pull request.
- Checks de importación, seguridad, generación y build.
- Aprobación de `CODEOWNERS` para rutas de gobierno y automatización.
- Conversaciones resueltas.
- Rama actualizada antes del merge cuando la política lo requiera.
- Prohibición de force-push y eliminación.

## 14. Validaciones obligatorias

### 14.1 En el origen

- Esquema de `asset.yaml`.
- Identificadores y versiones.
- Tests propios del activo.
- Enlaces y documentación mínima.
- Secret scanning.
- Evaluación de prompts, herramientas y permisos.
- Conformidad Agent Plugins cuando aplique.
- Reproducibilidad del paquete y checksums.

### 14.2 En el catálogo

- Origen presente en la allowlist.
- Tag y commit válidos e inmutables.
- Integridad del paquete.
- Esquema y versión de contrato soportados.
- Identificador único y propiedad de rutas.
- Compatibilidad con la taxonomía.
- Ausencia de secretos.
- Validación de agentes, skills, plugins y MCP.
- Generación de datos sin diferencias inesperadas.
- Build completo del portal.
- Pruebas de regresión del importador.

## 15. Idempotencia, concurrencia y bucles

El proceso debe comparar contenido normalizado y locks antes de escribir:

- Si `sourceCommit`, versión y checksums ya están publicados, finaliza correctamente sin PR.
- Si existe una PR abierta para la misma fuente y release, la actualiza en lugar de crear otra.
- Si existe otra promoción activa de la misma fuente, se serializan mediante `concurrency`.
- Promociones de fuentes distintas pueden ejecutarse en paralelo si no poseen rutas comunes.
- Los commits automáticos de validación no deben iniciar una nueva promoción.
- Los cambios exclusivos en fechas de generación no son materiales.

El workflow de despliegue solo reacciona al merge en `main` o a eventos explícitos de actualización del catálogo. No debe volver a notificar al origen para evitar ciclos.

## 16. Trazabilidad y auditoría

La ficha de cada recurso debería mostrar:

- Repositorio y ruta de origen.
- Tag, commit y versión publicados.
- Fecha de última modificación funcional en origen.
- Fecha de promoción al catálogo.
- Equipo propietario.
- Estado de validación y fecha del escaneo.
- Enlace a la release y a la PR de promoción.

La fecha funcional no debe calcularse únicamente con `git log` del repositorio de publicación, porque ese valor representa cuándo se importó la copia. El manifiesto debe proporcionar la fecha o commit de origen y el generador debe conservar ambos conceptos.

## 17. Configuración de fuentes autorizadas

El catálogo debe versionar una allowlist, por ejemplo `.forge/sources.json`:

```json
{
  "schemaVersion": 1,
  "sources": [
    {
      "repository": "bbva/ai-assets-agents",
      "owners": ["team-ai-platform"],
      "allowedKinds": ["Agent"],
      "requireSignedTag": true,
      "status": "active"
    },
    {
      "repository": "bbva/ai-assets-platform",
      "owners": ["team-ai-platform"],
      "allowedKinds": ["Skill", "Plugin", "McpServer"],
      "requireSignedTag": true,
      "status": "active"
    }
  ]
}
```

La incorporación de un nuevo origen requiere una PR independiente revisada por gobierno y seguridad. Una solicitud `repository_dispatch` no puede registrarse a sí misma como fuente autorizada.

## 18. Operación manual y recuperación

El workflow receptor debe ofrecer `workflow_dispatch` para:

- Reintentar una promoción fallida.
- Importar una release histórica.
- Recuperarse de una interrupción de GitHub Actions.
- Ejecutar una previsualización sin crear PR.

La ejecución manual recibe repositorio, tag y nombre del paquete; nunca una URL arbitraria. El workflow resuelve la descarga desde un repositorio previamente autorizado.

Antes de reintentar:

1. Comprobar si ya existe una PR para esa release.
2. Revisar el log y el artefacto de diagnóstico.
3. Corregir el origen si el paquete es inválido.
4. Publicar una nueva release si el contenido cambia.
5. Reejecutar sin modificar manualmente la rama generada.

## 19. Resolución de incidencias

| Síntoma | Causa probable | Acción |
| --- | --- | --- |
| No se crea la PR | GitHub App sin acceso, origen no autorizado o payload inválido | Revisar instalación, permisos, allowlist y evento recibido. |
| La PR no ejecuta checks | Restricción de eventos creados con `GITHUB_TOKEN` | Usar GitHub App o invocar explícitamente el workflow de validación. |
| El recurso no aparece | Ruta o nombre no reconocido por el generador | Revisar la tabla de materialización y ejecutar `npm run data`. |
| Falla la metadata | Identificador, versión o taxonomía inválidos | Corregir el descriptor en origen y publicar una nueva release. |
| Se intenta sobrescribir otro activo | Colisión de identificador o propiedad de ruta | Cambiar el identificador o resolver la propiedad mediante una PR de gobierno. |
| Se repite una PR sin cambios | El paquete incluye timestamps o contenido no determinista | Normalizar la salida y excluir fechas del cálculo material. |
| El origen eliminó un activo pero sigue visible | La release es parcial o no declara la baja | Publicar un inventario completo o una operación de retirada explícita. |
| El build falla después de importar | Contrato válido pero representación no compatible | Corregir importador o portal; no integrar contenido parcial. |

## 20. Pruebas de aceptación del flujo

Como mínimo deben automatizarse estos casos:

1. Alta de un agente desde un origen autorizado.
2. Alta de una skill independiente con referencias y scripts.
3. Alta de un plugin que incluya skills y MCP.
4. Rechazo de un origen no autorizado.
5. Rechazo de checksum incorrecto.
6. Rechazo de rutas con `..`, absolutas o enlaces simbólicos.
7. Rechazo de un secreto de prueba sin mostrar su valor.
8. Actualización de una versión existente.
9. Ejecución repetida sin cambios y sin una segunda PR.
10. Dos promociones concurrentes de la misma fuente.
11. Deprecación y baja explícita.
12. Rollback a una release aprobada.
13. Nuevo `kind` procesado por un adaptador sin cambiar el protocolo de promoción.
14. Fallo del build que impide merge y despliegue.
15. Merge correcto que actualiza el portal y conserva procedencia.

## 21. Plan de implantación

### Fase 1: contrato y prueba de concepto

1. Aprobar `asset.yaml`, `release-manifest.json` y sus esquemas.
2. Crear `.forge/sources.json` y el formato de lock.
3. Implementar un empaquetador para un repositorio piloto de agentes.
4. Implementar importación en modo `--dry-run`.
5. Verificar alta, actualización e idempotencia sin crear PR.

### Fase 2: promoción mediante PR

1. Crear la GitHub App.
2. Añadir `repository_dispatch` y `workflow_dispatch`.
3. Implementar descarga, verificación, materialización y creación de PR.
4. Proteger ramas y configurar `CODEOWNERS`.
5. Añadir checks de generación, build y seguridad a las PR automáticas.

### Fase 3: procedencia y ciclo de vida

1. Ampliar el modelo del portal con datos de origen y promoción.
2. Separar fecha funcional y fecha de importación.
3. Implementar deprecación, baja y rollback.
4. Mostrar release y PR de origen en la ficha del activo.

### Fase 4: más tipos y más orígenes

1. Incorporar skills, plugins y MCP.
2. Añadir repositorios por dominio mediante PR de gobierno.
3. Publicar el procedimiento para registrar nuevos `kind`.
4. Medir tiempos, fallos y volumen de promociones.

## 22. Checklist para equipos de origen

Antes de solicitar una promoción:

- [ ] El activo tiene identificador estable y owner.
- [ ] La versión cumple Semantic Versioning.
- [ ] El descriptor valida contra el esquema vigente.
- [ ] Contenido, documentación y ejemplos están actualizados.
- [ ] Las pruebas y evaluaciones son correctas.
- [ ] No existen secretos ni datos productivos.
- [ ] Los permisos, herramientas y endpoints están declarados.
- [ ] El paquete se generó desde el commit exacto del tag.
- [ ] Los checksums son reproducibles.
- [ ] La release es inmutable y accesible para la GitHub App.
- [ ] Los cambios incompatibles están identificados.
- [ ] Existe una estrategia de rollback.

## 23. Checklist para revisores del catálogo

- [ ] El repositorio está autorizado para los `kind` incluidos.
- [ ] El tag, commit, manifiesto y checksum coinciden.
- [ ] No hay colisiones de identificador o propiedad de archivos.
- [ ] Las altas, actualizaciones y bajas están enumeradas.
- [ ] La metadata de gobierno es válida.
- [ ] Los resultados de seguridad son aceptables.
- [ ] Los cambios de herramientas, permisos y MCP están justificados.
- [ ] El generador descubre todos los activos esperados.
- [ ] El portal compila sin errores.
- [ ] La PR no contiene archivos ajenos a la promoción.
- [ ] El lock registra la procedencia exacta.
- [ ] El rollback es viable.

## 24. Decisiones que debe cerrar la organización

Antes de implantar el modelo se deben acordar explícitamente:

1. Nombre y propietarios de la GitHub App.
2. Repositorios de origen iniciales.
3. Formato definitivo de los esquemas.
4. Política de tags firmados y retención de releases.
5. Quién aprueba metadata de gobierno y nuevos tipos.
6. Umbrales de seguridad que bloquean una promoción.
7. Política de deprecación y tiempo de retirada.
8. Tratamiento de activos privados o restringidos.
9. SLA de revisión y publicación.
10. Procedimiento de retirada urgente.

Estas decisiones no cambian la arquitectura: repositorio de origen como fuente canónica, release inmutable como unidad de intercambio y pull request como puerta de entrada al catálogo.
