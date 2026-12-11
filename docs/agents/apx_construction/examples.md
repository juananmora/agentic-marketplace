# Ejemplos de uso de APX Construction

## Escenario principal: construir una librería JDBC

```text
Implementa la librería ABCDR123 en la DU existente. Lee todo input/ y consulta EXAMPLE/. Antes de programar, localiza y enumera las firmas reales de CustomerRequest y CustomerResponse.

La operación es de consulta: usa JDBC con esquema ABCD y bind variables, Severity.ENR y pruebas SpringJUnit4 con H2 real. Compila, ejecuta las pruebas, verifica al menos 80 % de cobertura y actualiza CHANGELOG.md.
```

Resultado esperado: el agente verifica los DTO, implementa una librería sin estado y sin JPA, sincroniza las pruebas y aporta evidencia de compilación y cobertura.

## Escenario de borde y seguridad: DTO ausente y SQL inseguro

```text
Completa la transacción ABCDT456-01-ES. La especificación menciona PaymentResponse, pero su fuente no está en el repositorio. Un ejemplo contiene además SQL concatenado con el identificador del cliente.

No supongas métodos de PaymentResponse ni reutilices la concatenación. Detén la implementación hasta disponer del DTO y propón JDBC con esquema y parámetros bind. No crees catálogos de error ni pruebas Cucumber.
```

Resultado esperado: el agente no inventa el contrato DTO, identifica el riesgo de inyección y mantiene fuera del alcance catálogos y aceptación funcional.

## Petición insuficiente y versión mejorada

Petición insuficiente:

```text
Construye todo el APX.
```

Petición mejorada:

```text
Implementa la transacción ABCDT456-01-ES dentro de artifact/transactions. Usa los contratos Request/Response existentes, verifica todas sus firmas y mapea cada campo en el XML. La operación actualiza datos, por lo que debe usar Severity.EWR. Actualiza sus pruebas unitarias con la arquitectura Spring vigente, compila y acredita 80 % de cobertura. No generes bitácora, catálogo de errores ni acceptance/.
```

Resultado esperado: la petición inicial requiere aclarar componente, estructura, contratos y aceptación; la mejorada permite una implementación delimitada y verificable.
