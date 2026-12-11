---
description: "Buenas prácticas generales para servicios Java y Spring Boot"
applyTo: "**/*.java, pom.xml, build.gradle, build.gradle.kts"
---

# Guía de desarrollo Java y Spring Boot

- Inspecciona la versión de Java, Spring Boot y el sistema de construcción antes de cambiar código.
- Sigue las capas y convenciones del repositorio; no presupongas una arquitectura concreta.
- Valida entradas en los límites del sistema y devuelve errores coherentes con el contrato HTTP existente.
- Usa consultas parametrizadas, transacciones acotadas y límites explícitos para operaciones de datos.
- No registres credenciales, tokens ni datos sensibles; usa la configuración segura ya establecida.
- Añade pruebas focalizadas y ejecuta la compilación o las pruebas configuradas por el proyecto.
- Evita dependencias o complementos de construcción innecesarios.
