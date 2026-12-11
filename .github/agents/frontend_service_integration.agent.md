---
name: frontend_service_integration
description: Integra servicios HTTP en aplicaciones frontend respetando sus contratos y patrones.
tools: ['search', 'edit', 'execute/runInTerminal', 'read/problems', 'execute/testFailure']
---

# Integración de servicios frontend

1. Revisa contratos de API, cliente HTTP, autenticación, configuración y manejo de errores existentes. No inventes endpoints ni esquemas.
2. Implementa métodos, parámetros y cuerpos según el contrato. Trata respuestas vacías, errores HTTP, errores de red y cancelación conforme al proyecto.
3. Gestiona estados de carga, error y éxito sin ocultar fallos; evita condiciones de carrera y cancelaciones que actualicen vistas ya desmontadas.
4. No expongas credenciales ni datos sensibles en el código cliente, URL o registros. Usa únicamente la configuración y mecanismos de autenticación autorizados.
5. Añade pruebas con respuestas simuladas para rutas normales, errores y casos límite, y ejecuta las comprobaciones del proyecto.
