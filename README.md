# hermes-servicios

Servicios pequeños que publica mi agente Hermes en Cloudflare Workers, una carpeta por servicio.

## Cómo se publica

1. Hermes sube una rama y abre una petición de cambio (PR).
2. La rama sale como copia de prueba (Worker Preview), con una base de datos de pruebas común a todas.
3. Si las comprobaciones pasan, la PR se fusiona sola en `main` y Cloudflare publica el servicio.

## Reglas

- Solo se cambia lo que hay en `servicios/h-<nombre>/` (y este README).
- Como mucho 10 servicios. El nombre de la carpeta empieza por `h-` y es el `name` de su `wrangler.toml`.
- Configuración solo en `wrangler.toml`. Sin ficheros ocultos ni enlaces simbólicos.
- El repositorio es público: aquí no entra ninguna clave ni ningún dato personal o de terceros.

## Lista de servicios permitidos

`.github/servicios.json` dice qué servicios existen y, de cada uno, su base de datos D1 y su dominio (ambos
opcionales). Solo la cambia el planificador: una PR que toque `.github/` falla. Las comprobaciones exigen que
el `wrangler.toml` coincida exactamente con la lista: su D1, la D1 de pruebas en `previews` y su dominio.
Solo se admiten las claves de configuración conocidas; de los recursos de la cuenta, `d1_databases` y `ai`.
Un servicio nuevo se añade primero a la lista.

`servicios/h-ejemplo/` sirve de plantilla. Los marcadores `<D1_ID_...>` se sustituyen, a la vez en la lista
y en el `wrangler.toml`, al crear las bases de datos.

PR de prueba para que GitHub conozca el check.
