# Asistente de consultas SOLUTEC (Google Apps Script + Gemini)

Automatización opcional, separada del sitio. El sitio sigue siendo estático y el formulario sigue abriendo el correo con la consulta cargada; esta automatización se encarga de responder y avisar cuando ese mail llega a `solutec.consultas@gmail.com`.

## Qué hace

1. Busca mails **no leídos** con asunto que empiece con `Consulta Solutec`.
2. Gemini clasifica la consulta en: Sistemas de gestión · Software a medida · Desarrollo web · Otro.
3. Genera una respuesta breve, profesional y sin datos inventados.
4. Responde al visitante por email desde la propia casilla.
5. Te envía un aviso interno con:
   - categoría,
   - resumen de la consulta,
   - mensaje original,
   - un link `wa.me` con el resumen listo para derivar por WhatsApp.
6. Marca el hilo como leído y le pone la etiqueta `Solutec/IA-Respondido` para no responderlo dos veces.

No necesita servidor, no se publica en GitHub Pages y no expone claves en el sitio.

## Costos y seguridad

- **Apps Script y Gmail:** gratis dentro de los límites de cuota de Google.
- **Gemini:** usar la capa gratuita de Google AI Studio. Si se agota, la API devuelve error y el hilo queda sin responder (se puede reintentar más tarde).
- **WhatsApp:** no usa WhatsApp Business API. El aviso incluye un link `wa.me`; vos confirmás el envío desde tu app. No hay costo.
- Las claves se guardan en **Propiedades del script**, no en archivos del repo.
- Solo se procesan mails entrantes con el asunto del formulario; se ignoran los enviados por la propia casilla.

## Configuración (una sola vez)

### 1. Conseguir la API key de Gemini

1. Entrá a <https://aistudio.google.com/app/apikey>.
2. Iniciá sesión con tu cuenta de Google.
3. Creá una API key.
4. Copiala; la vas a pegar en el paso 3.

Si el modelo cambia, podés cambiar también el nombre del modelo en las propiedades.

### 2. Crear el proyecto de Apps Script

1. Entrá a <https://script.google.com/home>.
2. **Nuevo proyecto**.
3. Poné un nombre, por ejemplo `Solutec — Asistente de consultas`.
4. Borrá el `Code.gs` que viene por defecto y pegá el contenido de `Code.gs` de esta carpeta.
5. Guardá (`Ctrl+S`).

### 3. Cargar las propiedades

En el editor: **Configuración del proyecto** (ícono de engranaje) → **Propiedades del script** → **Agregar propiedad**.

| Propiedad | Valor |
|---|---|
| `GEMINI_API_KEY` | La key copiada en el paso 1 |
| `NOTIFY_EMAIL` | `solutec.consultas@gmail.com` (o el email donde querés recibir el aviso) |
| `WHATSAPP_NUMBER` | `5493413361923` |
| `GEMINI_MODEL` | `gemini-2.5-flash` (opcional; si falla, probá otro modelo disponible) |

No publiques el script como aplicación web. No hace falta.

### 4. Instalar el disparador

1. En el editor, elegí la función `instalarTrigger` en el selector de funciones.
2. Presioná **Ejecutar**.
3. Google va a pedir autorización para Gmail, correo y `UrlFetchApp`. Aceptá con tu cuenta `solutec.consultas@gmail.com`.
4. Si aparece una advertencia de “app no verificada”, entrá en **Configuración avanzada → Ir a Solutec — Asistente de consultas (inseguro)**. Es tu propio script.

El trigger ejecuta `procesarConsultas` cada 5 minutos.

### 5. Probar

1. Desde otro email, enviá un mensaje a `solutec.consultas@gmail.com` con asunto:
   `Consulta Solutec — Prueba`
2. Esperá hasta 5 minutos.
3. Revisá:
   - el visitante recibió una respuesta automática;
   - te llegó el aviso interno con el link de WhatsApp;
   - el hilo tiene la etiqueta `Solutec/IA-Respondido`.

## Pausar o desactivar

Ejecutá una vez la función `pausarTrigger`. Los mails van a seguir llegando a Gmail, pero no se responderán automáticamente.

## Límites a tener en cuenta

- Procesa hasta 20 hilos por ejecución (configurable en `CONFIG.maxHilosPorEjecucion`).
- El mensaje se recorta a 4000 caracteres antes de mandarlo a Gemini.
- Si querés que responda también mensajes que llegan **directamente a tu WhatsApp**, hace falta WhatsApp Cloud API + un webhook público. Eso es una ampliación separada; este sistema no lo hace.

## Archivos

| Archivo | Contenido |
|---|---|
| `Code.gs` | Código de la automatización |
| `README.md` | Esta guía de instalación |
