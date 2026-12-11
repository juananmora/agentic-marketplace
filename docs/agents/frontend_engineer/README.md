# Frontend Engineer

> Implementa interfaces web accesibles y su navegación con el framework y el sistema de diseño que ya usa el proyecto.

## Cuándo usarlo

| Situación | Encaje | Alternativa recomendada |
|---|---|---|
| Nueva pantalla o componente a partir de un diseño | Ideal | — |
| Corregir problemas de accesibilidad o responsive | Ideal | — |
| Conectar la pantalla con una API | Parcial | `frontend_service_integration` |
| Flujos de varios pasos con estado | Parcial | `frontend_multistep_navigation` |

## Cómo invocarlo

```text
Crea la pantalla de detalle de pedido según el diseño de docs/ui/order-detail.png.
Usa los componentes del sistema de diseño existente, añade la ruta
/orders/:id y asegúrate de que funciona con teclado y lector de pantalla.
```

## Cómo trabaja

1. **Detecta** el framework, el enrutador, el sistema de diseño y las herramientas de pruebas del proyecto.
2. **Reutiliza** componentes y tokens existentes antes de crear nada nuevo.
3. **Implementa** con HTML semántico, estados de carga, vacío y error, y diseño responsive.
4. **Verifica la accesibilidad:** foco visible, etiquetas, contraste y navegación por teclado.
5. **Prueba** con la herramienta existente y ejecuta lint y build.

## Lista de comprobación de calidad

| Área | Qué se comprueba |
|---|---|
| Semántica | Encabezados ordenados, `button` para acciones y `a` para navegación |
| Teclado | Todo es alcanzable y operable sin ratón |
| Estados | Carga, vacío, error y éxito diseñados |
| Responsive | Sin desbordamientos entre 320 px y escritorio |
| Contraste | Texto y controles cumplen WCAG AA |

> **Sistema de diseño primero:** el agente no introduce librerías de UI ni estilos paralelos si el proyecto ya tiene los suyos.

## Agentes relacionados

- `frontend_service_integration`: conecta la interfaz con servicios HTTP.
- `frontend_navigation_developer`: rutas y navegación accesible.