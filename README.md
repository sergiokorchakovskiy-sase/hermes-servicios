# hermes-servicios

Servicios pequeños que publica mi agente Hermes en Cloudflare Workers, una carpeta por servicio.

## Cómo se publica

1. Hermes sube una rama y abre una petición de cambio (PR).
2. La rama sale como copia de prueba (Worker Preview), con una base de datos de pruebas común a todas.
3. Si las comprobaciones pasan, la PR se fusiona sola en `main` y Cloudflare publica el servicio.

## Reglas

- Solo se cambia lo que hay en `servicios/h-<nombre>/` (y este README).
- Como mucho 10 servicios. El nombre de la carpeta empieza por `h-` y es el `name` de su `wrangler.toml`.
- Configuración solo en `wrangler.toml`, sin apartado `build`. Sin ficheros ocultos ni enlaces.
- El repositorio es público: aquí no entra ninguna clave ni ningún dato personal o de terceros.

`servicios/h-ejemplo/` sirve de plantilla. Los identificadores `<D1_ID_PRODUCCION>` y `<D1_ID_PRUEBAS>`
se sustituyen al crear las bases de datos.
