# hermes-servicios

Servicios pequeños que publica mi agente Hermes en Cloudflare Workers, una carpeta por servicio.

## Cómo se publica

1. Antes de subir nada, la orden de Hermes revisa los ficheros en busca de secretos y datos sensibles.
2. Hermes sube una rama `hermes/<servicio>/<id>` y abre una petición de cambio (PR).
3. Si las comprobaciones pasan, la PR se fusiona sola en `main` y Cloudflare publica el servicio.

No hay copias de prueba por rama (Previews): solo se despliega lo que entra en `main`.

## Reglas

- Solo se cambia lo que hay en `servicios/h-<nombre>/` (y este README).
- Como mucho 10 servicios. El nombre de la carpeta empieza por `h-` y es el `name` de su `wrangler.toml`.
- Configuración solo en `wrangler.toml`. Sin ficheros ocultos ni enlaces simbólicos.
- Sin dependencias: ni `package.json`, ni ficheros de bloqueo, ni `node_modules`, ni `.npmrc`, `.yarnrc` o `.nvmrc`.
- Solo ficheros `.js`, `.mjs`, `.toml`, `.sql` y `.md`. `main` y `migrations_dir` apuntan dentro de la carpeta del servicio.
- En el `wrangler.toml` no valen `previews`, `build`, `assets`, `alias`, `define`, `env`, `triggers` ni `observability`.
- En el `wrangler.toml` son obligatorios `workers_dev = false` y `preview_urls = false`: al servicio solo se entra por su dominio.
- Sin `.gitleaksignore` ni `.gitleaks.toml` en ninguna parte del repositorio.
- El repositorio es público: aquí no entra ninguna clave ni ningún dato personal o de terceros.

## Lista de servicios permitidos

`.github/servicios.json` dice qué servicios existen y, de cada uno, su base de datos D1 y su dominio (ambos
opcionales). Solo la cambia el planificador: una PR que toque `.github/` falla, y las comprobaciones leen la
lista de `main`, no la de la PR. El `wrangler.toml` tiene que coincidir exactamente con la lista: su D1 y su
dominio. Solo se admiten las claves de configuración conocidas; de los recursos de la cuenta, `d1_databases`
y `ai`. Un servicio nuevo se añade primero a la lista.

`servicios/h-ejemplo/` sirve de plantilla.
