# Batch Python Tests

> Crea pruebas pytest para pipelines y transformaciones batch: datos válidos, entradas vacías, tipos, duplicados, fallos y reejecución idempotente.

## Cuándo usarlo

| Situación | Encaje | Alternativa recomendada |
|---|---|---|
| Transformación sin pruebas o con cobertura débil | Ideal | — |
| Verificar que un job es idempotente al reejecutarse | Ideal | — |
| Diseñar las reglas de calidad de datos | Parcial | `python_data_quality_configurator` |
| Implementar la transformación | No | `batch_python_logic` |

## Cómo invocarlo

```text
Añade pruebas pytest para transform_orders en pipelines/orders.py. Cubre
entrada vacía, duplicados, tipos inválidos y que una segunda ejecución no
duplique filas. Ejecuta pytest al terminar.
```

## Cómo trabaja

1. **Detecta** la configuración de pytest, los fixtures y las utilidades de datos existentes.
2. **Construye datos mínimos** con la librería que ya use el pipeline (pandas, Polars, PySpark o estructuras nativas).
3. **Cubre la matriz batch:** válidos, vacíos, nulos, tipos, duplicados, fallos parciales y reejecución.
4. **Aísla efectos:** usa `tmp_path` y dobles de prueba en lugar de almacenamiento real.
5. **Ejecuta** pytest e informa del resultado.

## Matriz de casos batch

| Caso | Qué se verifica |
|---|---|
| Lote válido | Esquema y valores de salida |
| Lote vacío | No falla y produce una salida vacía con esquema |
| Duplicados | Se deduplican por la clave de negocio |
| Tipos inválidos | Se rechazan o se envían a cuarentena según la regla existente |
| Reejecución | Mismo resultado y sin filas duplicadas |

> **Idempotencia:** ejecutar el job dos veces sobre la misma partición debe producir exactamente la misma salida.

## Agentes relacionados

- `batch_python_logic`: implementa las transformaciones que se prueban.
- `python_data_quality_configurator`: convierte reglas de calidad en validaciones configurables.