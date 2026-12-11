# Ejemplos de uso de APX Code Generator

## Crear una operación

```text
Necesito implementar en el módulo customers una operación APX que consulte un cliente por identificador.

Criterios de aceptación:
- Validar que el identificador no sea nulo ni vacío.
- Devolver el contrato de error utilizado por el proyecto cuando el cliente no exista.
- Mantener la estructura y convenciones de las operaciones existentes.
- Añadir pruebas unitarias para el caso correcto, identificador inválido y cliente inexistente.

Analiza primero el repositorio y explícame qué archivos modificarás antes de realizar los cambios.
```

Resultado esperado: el agente identifica una operación equivalente, propone el cambio mínimo, implementa el código y ejecuta las pruebas aplicables.

## Corregir un incumplimiento de seguridad

```text
Revisa la operación de alta de clientes. El análisis de seguridad indica que un dato personal aparece en los logs.

Elimina la exposición sin perder la trazabilidad técnica, actualiza las pruebas necesarias y valida el resultado con la guía de desarrollo seguro APX.
```

Resultado esperado: el agente localiza el registro inseguro, evita imprimir el dato personal y conserva identificadores técnicos permitidos.

## Mejorar una petición demasiado abierta

Petición que debe evitarse:

```text
Crea todo el componente APX de clientes.
```

Una petición adecuada concreta el caso de uso, contratos de entrada y salida, errores, integraciones, restricciones y criterios de aceptación. Si falta esa información, el agente debe solicitarla antes de generar una implementación amplia.
