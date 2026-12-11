# APX DTO Generator

## Propósito

APX DTO Generator crea exclusivamente Data Transfer Objects para componentes BBVA APX. Analiza todos los requisitos y los contratos JSON de entrada y salida, conserva su estructura completa y genera clases Java 17, enums, POM OSGi, README y pruebas.

## Flujo del agente

![Diagrama UML de secuencia del flujo de APX DTO Generator](images/apx-dtos-generate-sequence.svg)

El agente enumera primero todas las clases necesarias y sus dependencias, las genera desde las más simples hasta las compuestas y contrasta campo por campo el resultado con los JSON antes de compilar y probar.

## Cuándo utilizarlo

- Generar Request y Response DTO desde `input/json_Input.json` y `input/json_Output.json`.
- Crear DTOs anidados y enums respetando el mismo nivel de anidamiento del contrato.
- Preparar el módulo `{UUAA}C{CODE}` con empaquetado OSGi y exclusiones Sonar requeridas.
- Añadir pruebas de métodos públicos y documentación de uso del componente DTO.

No debe utilizarse para crear librerías, transacciones, lógica de negocio, bitácoras, catálogos de error ni manejadores de excepciones.

## Requisitos previos

- Todos los documentos de requisitos están disponibles en `input/`.
- Existen `input/json_Input.json` y `input/json_Output.json` completos y válidos.
- Se conocen UUAA, código de componente y obligatoriedad de campos.
- Puede detectarse si el proyecto usa `artifact/dtos/` o una estructura standalone.
- Maven y Java 17+ están disponibles.

## Cómo utilizarlo

1. Seleccione `apx_dtos_generate` y proporcione UUAA y código del DTO.
2. Confirme las rutas de los JSON de entrada y salida.
3. Indique campos obligatorios, valores fijos y datos sensibles si no están explícitos en el contrato.
4. Revise el inventario de Request, Response, clases anidadas y enums antes de generar.
5. Compruebe el informe de cobertura de campos, compilación, pruebas y changelog.

## Resultado esperado

- Request y Response con todos los campos del JSON, sin omisiones.
- Clases anidadas y enums en paquetes APX correctos.
- Campos privados, wrappers, getters/setters, `Serializable`, `equals`, `hashCode` y `toString`.
- Valores sensibles ofuscados como `"***"` en `toString()`.
- POM `bundle` con Maven Bundle Plugin y tres exclusiones Sonar/CPD.
- Pruebas aprobadas con al menos 80 % de cobertura y `CHANGELOG.md` actualizado.

## Límites y revisión humana

- Los DTO son contenedores de datos y no incorporan lógica de negocio.
- El agente no crea módulos de librería o transacción ni estructuras DU completas.
- Las anotaciones de validación solo se agregan si el contrato transaccional las exige.
- Los tipos ambiguos, la obligatoriedad no documentada y los valores enum requieren aclaración.

## Seguridad

Contraseñas, PIN, tokens y números de tarjeta deben quedar ofuscados en `toString()`. No deben incluirse secretos ni datos productivos en JSON de muestra, pruebas, logs o documentación.

## Responsabilidad

El equipo propietario valida que el contrato JSON, la clasificación de campos sensibles y las decisiones de tipo representen el contrato funcional real.
