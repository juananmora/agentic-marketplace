# Casos de uso

Ejemplos ilustrativos con pandas; el agente usa la librería que ya emplee el pipeline.

## Transformación de pedidos

```text
Añade pruebas pytest para transform_orders. Cubre lote vacío, duplicados por
order_id e importes no numéricos. Ejecuta pytest.
```

```python
import pandas as pd
import pytest

from pipelines.orders import transform_orders


def test_removes_duplicates_by_order_id():
    raw = pd.DataFrame({"order_id": [1, 1, 2], "amount": ["10.50", "10.50", "7.00"]})

    result = transform_orders(raw)

    assert result["order_id"].tolist() == [1, 2]


def test_empty_batch_keeps_schema():
    raw = pd.DataFrame(columns=["order_id", "amount"])

    result = transform_orders(raw)

    assert result.empty
    assert list(result.columns) == ["order_id", "amount"]
```

```text
Informe final
- Nuevo: tests/pipelines/test_orders.py (5 casos)
- pytest tests/pipelines -q → 5 passed
```

## Reejecución idempotente

```text
Comprueba que ejecutar run_daily_job dos veces sobre la misma fecha no
duplica filas en la salida.
```

```python
def test_rerun_is_idempotent(tmp_path):
    run_daily_job(date="2026-01-31", output_dir=tmp_path)
    first = read_output(tmp_path)

    run_daily_job(date="2026-01-31", output_dir=tmp_path)

    assert read_output(tmp_path).equals(first)
```

## Fallo parcial

```text
Si una fila tiene una fecha inválida, el job debe mandarla a cuarentena y
seguir con el resto. Escribe la prueba.
```

> **Resultado esperado:** la prueba verifica el número de filas procesadas, el contenido de la cuarentena y que el job no termina con excepción.