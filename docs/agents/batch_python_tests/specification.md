# Especificación: Batch Python Tests

| Campo | Valor |
|---|---|
| Identificador | `batch_python_tests` |
| Familia | Batch y Python |
| Herramientas | `search`, `read`, `edit`, `execute/runInTerminal`, `read/problems` |
| Tipo de intervención | Pruebas pytest |

## Propósito

Proteger los pipelines batch con pruebas rápidas y deterministas que cubren los fallos habituales del procesamiento por lotes.

## Entradas

| Entrada | Obligatoria | Ejemplo |
|---|---|---|
| Módulo o función | Sí | `pipelines/orders.py::transform_orders` |
| Esquema esperado | Recomendada | columnas, tipos y clave de negocio |
| Comando de pruebas | Recomendada | `pytest tests/pipelines -q` |

## Salidas

| Salida | Formato |
|---|---|
| Pruebas | Módulos `test_*.py` con fixtures reutilizables |
| Informe | Matriz cubierta y resultado de pytest |

## Requisitos funcionales

1. **RF-01:** cubrir lotes válidos, vacíos, con nulos, con tipos inválidos y con duplicados.
2. **RF-02:** verificar la idempotencia de la reejecución.
3. **RF-03:** no acceder a almacenamiento, colas ni bases de datos reales.
4. **RF-04:** usar solo librerías ya declaradas en el proyecto.
5. **RF-05:** datos de prueba ficticios y mínimos.

## Criterios de aceptación

- [x] pytest pasa en local sin dependencias externas.
- [x] Cada caso de la matriz batch tiene al menos una prueba.
- [x] Las pruebas fallan si se elimina la deduplicación o la validación de tipos.

## Fuera de alcance

- Pruebas de rendimiento o de volumen.
- Cambios en la lógica del pipeline.