# 06. Workflows de GitHub Actions

```mermaid
sequenceDiagram
  participant Dev as Desarrollador
  participant Repo as Repositorio
  participant GA as GitHub Actions
  participant Portal as Portal publicado
  Dev->>Repo: Crear cambio
  Repo->>GA: Disparar workflow
  GA->>GA: Validar recursos y seguridad
  GA->>Portal: Publicar sitio si pasa
```

## 1. Objetivo de la automatización

Los workflows deben garantizar que los cambios en recursos, validaciones y publicación se gestionen de forma automática, reproducible y trazable.

## 2. Workflows requeridos

### 2.1 Validación de plugins y MCP

Debe existir un workflow que:

- Ejecute validaciones sobre `plugin.json` y `mcp.json`.
- Revise que los manifiestos cumplan reglas mínimas.
- Publique resultados claramente cuando falle la validación.

### 2.2 Generación de datos

Debe existir un workflow que:

- Instale dependencias.
- Ejecute el script de generación.
- Revise que se generen los artefactos esperados.
- Compare resultados con el estado del repositorio cuando aplique.

### 2.3 Validación de agentes, skills y plugins y actualización de metadatos

Debe existir un workflow que:

- Analice agentes, skills y plugins cuando cambien o cuando se ejecute de forma manual o programada.
- Valide su estructura, contenido, metadata y cumplimiento mínimo de reglas del catálogo.
- Identifique riesgos de seguridad, validación, cumplimiento y calidad.
- Calcule o actualice propiedades normalizadas como `catalogScore`, `riskScore`, `severity`, `validationStatus`, `findingCount`, `findingsBySeverity`, `findings`, `scanner` y `scannedAt`.
- Mantenga dos escalas inequívocas: `catalogScore` entre 0 y 100, donde un valor mayor representa mayor confianza, y `riskScore` entre 0 y 100, donde un valor mayor representa mayor riesgo.
- Persista los resultados en archivos JSON versionados. Las ubicaciones de referencia son `website/data/resource-metadata.json` para metadata común y scoring de catálogo, `website/data/skill-security.json` para seguridad de skills y `website/data/plugin-validation.json` para plugins y MCP. La validación de agentes debe usar `website/data/agent-security.json` o integrarse en un contrato común versionado equivalente.
- Registre mediante commit únicamente cambios materiales en resultados normalizados. Una variación exclusiva de `scannedAt` o `generatedAt` no debe generar un commit.
- Genere resultados visibles para el repositorio y para el portal.
- Actualice los datos del catálogo con el estado de seguridad y validación más reciente.
- Dispare una nueva publicación del portal en GitHub Pages cuando los resultados cambien de forma relevante.

Un cambio material es cualquier alta, eliminación o modificación de un recurso, hallazgo, severidad, score, estado de validación o versión del scanner. Este flujo es un requisito crítico porque la revisión de seguridad no solo debe reportar hallazgos, sino que también debe refrescar el portal con la información más actualizada.

### 2.4 Flujo crítico de refresco del portal

```mermaid
sequenceDiagram
  participant Review as Revisión de seguridad o issue
  participant Data as Generador de datos
  participant Repo as Repositorio
  participant Pages as GitHub Pages
  participant User as Usuario
  Review->>Data: Calcular resultados normalizados
  alt Existen cambios materiales
    Data->>Repo: Confirmar metadata
    Repo->>Pages: Disparar publicación explícita
    Pages-->>User: Portal actualizado
  else Sin cambios materiales
    Data-->>Review: Finalizar sin commit ni despliegue
  end
```

El workflow debe comparar el resultado normalizado con la versión existente antes de escribir. Si no hay diferencias materiales, debe finalizar sin commit ni despliegue. El commit generado por automatización no debe volver a ejecutar el mismo escaneo; el refresco se debe realizar mediante `workflow_run`, `repository_dispatch`, `workflow_call` u otro encadenamiento explícito con condición de parada.

### 2.5 Publicación del portal desde cambios de contenido y resultados

El portal debe publicarse automáticamente cuando:

- Se produce un cambio en el contenido fuente del catálogo.
- Se actualiza información de seguridad o validación.
- Se modifica el estado de un recurso o de un issue.
- Se ejecuta un refresco manual o programado del catálogo.

La acción de publicación debe:

- Ejecutar la generación de datos.
- Regenerar los artefactos del portal.
- Publicar la salida en GitHub Pages.
- Garantizar que la versión visible en el portal refleje el estado más reciente del repositorio.

### 2.6 Alta de issues y refresco del portal

Debe existir un flujo que permita que el alta de una issue tenga impacto visible en la web:

- Cuando se crea o actualiza una issue, el sistema debe poder sincronizarla con los datos del portal.
- La información de issues debe actualizarse en el catálogo o en la página dedicada.
- Si la nueva issue modifica el contenido mostrado en la interfaz, el portal debe reflejar ese cambio tras una nueva publicación o regeneración.
- El proceso debe ser capaz de funcionar tanto por evento de GitHub como por ejecución manual.

Este requisito es importante porque la web no solo debe mostrar recursos estáticos, sino también el estado vivo del repositorio y de las incidencias asociadas al catálogo.

### 2.7 Despliegue del portal

Debe existir un workflow que:

- Genere el sitio estático.
- Publique la salida en GitHub Pages o un destino equivalente.
- Use un entorno preparado para despliegue automático.

### 2.8 Workflow manual y de rescaneo

Debe existir una ruta manual para:

- Ejecutar escaneos completos.
- Reintentar validaciones.
- Actualizar datos sin necesidad de un cambio de código.

## 3. Requisitos de ejecución

- Los workflows deben usar una versión estable de Node compatible con la app.
- Las instalaciones deben ser reproducibles mediante `npm ci` o un mecanismo equivalente.
- Los logs deben indicar claramente qué paso ha fallado.
- Los workflows de validación deben actualizar y confirmar mediante commit los resultados de scoring, vulnerabilidades y estado de cada agente, skill y plugin cuando exista un cambio material.
- Los commits automáticos deben limitarse a los archivos de datos esperados, usar la identidad `github-actions[bot]`, ejecutarse con un grupo de concurrencia por tipo de escaneo y resolver de forma controlada cambios concurrentes antes del `push`.
- Los jobs de análisis deben operar con `contents: read`; solo el job aislado que persiste resultados puede usar `contents: write`. Los permisos de `security-events`, `issues` o `pull-requests` deben declararse únicamente cuando el paso correspondiente los necesite.
- Un fallo al persistir o publicar resultados debe marcar el workflow como fallido y conservar el informe como artefacto; nunca debe publicar datos parciales como si fueran vigentes.
- La publicación debe ser explícita y trazable: cada actualización relevante debe dejar constancia de que el portal se ha regenerado y desplegado.
- Si un workflow de seguridad, validación o issues actualiza datos del portal, debe desencadenar de forma explícita una nueva publicación en GitHub Pages.

## 4. Reglas de calidad de CI

- Un cambio que afecte a un recurso debe validar su estructura y su metadata.
- Un cambio que afecte a seguridad o reglas de gobierno debe generar un resultado visible.
- Los workflows deben bloquear despliegues si la validación principal falla.

## 5. Artefactos de salida

Los workflows deben producir o actualizar:

- Datos generados para el portal.
- Resultados de validación y seguridad de agentes, skills, plugins y MCP.
- Resúmenes SARIF o equivalentes para integrarse con code scanning cuando el scanner lo soporte.
- Informes legibles y artefactos retenidos durante un periodo configurable para auditoría.
- Artefactos de despliegue estático.
