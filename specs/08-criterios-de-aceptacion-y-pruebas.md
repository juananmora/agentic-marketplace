# 08. Criterios de aceptación y pruebas

```mermaid
flowchart LR
  A["Cambio propuesto"] --> B["Validación"]
  B --> C["Aceptación"]
  B --> D["Rechazo con observaciones"]
```

## 1. Criterios de aceptación funcional

### 1.1 Descubrimiento

- **CA-01:** el sistema detecta agentes, skills, plugins y MCP tras ejecutar el generador.
- **CA-02:** los recursos aparecen en el catálogo con los metadatos mínimos y un identificador estable.

### 1.2 Navegación

- **CA-03:** el usuario puede navegar desde la landing a todas las vistas principales y regresar mediante navegación contextual.
- **CA-04:** la búsqueda y los filtros combinados actualizan los resultados sin perder el estado seleccionado.
- **CA-05:** la vista de detalle muestra información funcional, gobierno, relaciones y evaluación de seguridad disponible.

### 1.3 Validación

- **CA-06:** un recurso inválido se marca con un estado visible y la pipeline identifica la regla y el recurso que fallaron.
- **CA-07:** los workflows actualizan los resultados normalizados de agentes, skills y plugins en los contratos JSON definidos.
- **CA-08:** `catalogScore`, `riskScore`, severidad y conteos coinciden entre el informe del scanner, la metadata persistida y el portal.
- **CA-09:** una ejecución sin cambios materiales no crea commits ni inicia otro escaneo o despliegue.
- **CA-10:** un secreto confirmado bloquea la validación sin exponer su valor en logs, artefactos o UI.

### 1.4 Publicación

- **CA-11:** un cambio aprobado se publica correctamente en el portal mediante una ruta estable y reproducible.
- **CA-12:** un cambio material de scoring, vulnerabilidades o validación dispara explícitamente un nuevo despliegue.
- **CA-13:** un evento de issue configurado actualiza la vista de Issues sin requerir cambios manuales en el sitio.
- **CA-14:** un fallo de persistencia, generación o build impide publicar datos parciales.

## 2. Pruebas recomendadas

- Pruebas unitarias sobre parsing de datos y transformación de metadatos.
- Pruebas de integración del generador con el contenido del repositorio.
- Pruebas de UI para listado, detalle y filtros.
- Pruebas de workflow para validación y despliegue.
- Verificación manual del portal en un entorno local.

## 3. Casos de prueba clave

1. **CP-01:** añadir un agente nuevo y comprobar que aparece en el catálogo.
2. **CP-02:** añadir una skill sin metadata y comprobar que se marca como pendiente y “No evaluada”.
3. **CP-03:** introducir un plugin con `plugin.json` inválido y comprobar que falla la validación.
4. **CP-04:** publicar un cambio y comprobar que el portal se actualiza correctamente.
5. **CP-05:** comprobar el comportamiento con un recurso obsoleto o experimental.
6. **CP-06:** ejecutar dos veces el mismo escaneo y comprobar que la segunda ejecución no crea commit.
7. **CP-07:** modificar un hallazgo y comprobar que se actualizan ambos scores, el resumen de vulnerabilidades y el portal.
8. **CP-08:** simular un conflicto al persistir metadata y comprobar que el workflow falla sin publicar datos parciales.
9. **CP-09:** introducir un secreto de prueba reconocido por el scanner y comprobar que se bloquea sin imprimir el valor.
10. **CP-10:** crear, editar y cerrar una issue de prueba y comprobar su reflejo en el portal.

## 4. Matriz de trazabilidad

| Caso de uso | Requisitos relacionados | Criterios | Pruebas |
| --- | --- | --- | --- |
| CU-01 Explorar catálogo | 02 §2.2; 09 §3 | CA-03 | CP-04 |
| CU-02 Buscar agente | 02 §2.3 y §7; 09 §4 | CA-01, CA-04, CA-05 | CP-01 |
| CU-03 Consultar skill y seguridad | 02 §3.3; 03 §7; 09 §5 | CA-05, CA-08 | CP-02, CP-07 |
| CU-04 Revisar plugin | 02 §3.4; 06 §2.1; 09 §6 | CA-05, CA-06, CA-08 | CP-03, CP-07 |
| CU-05 Consultar MCP | 02 §3.5; 09 §7 | CA-05, CA-06 | CP-03 |
| CU-06 Consultar issues | 06 §2.6; 09 §8 | CA-13 | CP-10 |
| CU-07 Analizar SDLC | 02 §6; 09 §9 | CA-04, CA-05 | CP-01 |
| CU-08 Contribuir recurso | 07 §1; 09 §12 | CA-01, CA-06, CA-10 | CP-01, CP-09 |
| Automatización de seguridad | 05 §4; 06 §2.3-2.5 | CA-07-CA-12, CA-14 | CP-06-CP-09 |

## 5. Criterios de salida

El trabajo se considera completado cuando:

- La especificación cubre el alcance funcional y técnico del portal.
- Los requisitos son verificables y accionables.
- Se puede usar como base para desarrollar nuevas funcionalidades o reconstruir el portal desde cero.
- La matriz de trazabilidad no contiene casos de uso sin criterios de aceptación.
- Los 13 diagramas disponen de una versión PNG y una versión SVG verificadas.
