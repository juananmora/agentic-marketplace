# Política de seguridad

La seguridad de los agentes y skills es esencial para garantizar que sus
capacidades, instrucciones y dependencias se utilicen de forma controlada,
transparente y conforme a los permisos autorizados.

Esta política tiene como objetivo identificar y corregir vulnerabilidades que
puedan permitir el uso indebido de herramientas, la ejecución de acciones no
autorizadas, la exposición de información sensible, la manipulación de
instrucciones o la incorporación de contenido y dependencias maliciosas.

Agradecemos los reportes responsables que contribuyan a proteger a las
personas, los datos y los sistemas que interactúan con estos agentes y skills.

## Versiones soportadas

 Las correcciones de seguridad se aplican a la última versión publicada y a la
 rama `main`.

 | Versión | Soporte de seguridad |
 | --- | --- |
 | Última versión publicada | Sí |
 | `main` | Sí |
 | Versiones anteriores | No |

## Reportar una vulnerabilidad

Envía los reportes de vulnerabilidades por correo de seguridad (email) al buzón privado
de seguridad del equipo mantenedor. No publiques vulnerabilidades sin corregir
en issues, pull requests, discusiones u otros canales públicos.

La dirección del buzón debe ser configurada y mantenida por la organización que
administra este repositorio. No se publica una dirección inventada en esta
política: si no conoces el buzón, solicita el contacto al equipo mantenedor
antes de compartir detalles sensibles.

Tampoco incluyas públicamente exploits, credenciales, datos sensibles ni
instrucciones que faciliten el abuso.

 El reporte debe incluir, cuando sea posible:

 - una descripción clara de la vulnerabilidad;
 - la versión o el commit afectado;
 - el agente, skill o componente afectado;
 - los pasos necesarios para reproducir el problema;
 - una prueba de concepto segura;
 - el impacto potencial y un posible escenario de ataque;
 - cualquier mitigación conocida;
 - logs o evidencias relevantes, sin secretos ni datos personales.

## Alcance

 Se consideran especialmente relevantes los problemas que puedan provocar:

 - ejecución de código o comandos no autorizados;
 - escalada o elusión de permisos y políticas;
 - prompt injection con impacto sobre herramientas o datos;
 - acceso, exposición o exfiltración de secretos y datos sensibles;
 - traversal de rutas o acceso fuera del ámbito autorizado;
 - acciones destructivas sin autorización explícita;
 - manipulación u ocultación de resultados, evidencias o registros;
 - incorporación o ejecución de dependencias y recursos maliciosos;
 - comportamiento engañoso, malicioso u ofuscado en agentes o skills;
 - evasión de las comprobaciones de seguridad del proyecto.

 Si el hallazgo afecta a un agente o skill de otro repositorio, indica su URL,
 versión y procedencia. No adjuntes públicamente el contenido malicioso ni los
 detalles necesarios para evadir su detección.

## Gestión del reporte

 Los mantenedores revisarán el reporte, confirmarán si está dentro de alcance y
 podrán solicitar información adicional. Cuando se confirme una vulnerabilidad,
 se coordinarán la corrección, las versiones afectadas y la divulgación pública
 correspondiente.

 Durante este proceso se solicita mantener la confidencialidad hasta que exista
 una solución o los mantenedores acuerden la publicación. Se reconocerá la
 contribución del reportante cuando lo desee y sea posible.

## Mejoras no sensibles

Las sugerencias generales para mejorar la seguridad que no revelen una
vulnerabilidad explotable pueden proponerse mediante una issue o un pull
request público. Utiliza la plantilla o etiqueta de seguridad cuando esté
disponible.
