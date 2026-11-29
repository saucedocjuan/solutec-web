# Empezá acá — lo más simple

Pensá en esto como **un empleado que revisa tu Gmail cada 5 minutos**:

- ve una consulta nueva,
- la lee,
- escribe una respuesta,
- te avisa por mail con un botón para pasarle el texto a WhatsApp.

Vos no tocás el sitio web. Esto vive dentro de tu cuenta de Google.

---

## Paso 1 — Copiar la clave de la IA

1. Abrí este link: <https://aistudio.google.com/app/apikey>
2. Ingresá con tu Gmail.
3. Click en **Crear clave de API**.
4. Copiá el texto que aparece. Guardalo en un bloc de notas.

> Esa clave es como una contraseña. No la compartas ni la subas a GitHub.

---

## Paso 2 — Abrir el lugar donde se pega el código

1. Abrí: <https://script.google.com>
2. Ingresá con tu Gmail.
3. Click en **Nuevo proyecto**.

---

## Paso 3 — Pegar el código

1. En la carpeta del proyecto abrí el archivo:
   `automation/apps-script/Code.gs`
2. Presioná `Ctrl+A` para seleccionar todo y `Ctrl+C` para copiar.
3. Volvé a la página de Google. Borrá todo lo que aparece en el cuadro blanco.
4. Presioná `Ctrl+V` para pegar.
5. Presioná `Ctrl+S` para guardar.

---

## Paso 4 — Completar 4 datos

En el menú de la izquierda click en **Configuración del proyecto** (ícono de engranaje).

Buscá **Propiedades del script** y click en **Agregar propiedad**.

Cargá exactamente estos 4 renglones:

| Nombre | Qué poner |
|---|---|
| `GEMINI_API_KEY` | La clave que copiaste en el Paso 1 |
| `NOTIFY_EMAIL` | `solutec.consultas@gmail.com` |
| `WHATSAPP_NUMBER` | `5493413361923` |
| `GEMINI_MODEL` | `gemini-2.5-flash` |

Los dos últimos están listos para copiar y pegar.

---

## Paso 5 — Darle permiso para trabajar

1. Arriba, donde dice **Elegir función**, elegí `instalarTrigger`.
2. Click en **Ejecutar**.
3. Google va a preguntar si permitís leer y responder correos. Aceptá.
4. Si aparece un cartel que dice **“Esta app no está verificada”**:
   - click en **Configuración avanzada**,
   - después click en **Ir a Solutec — Asistente de consultas (inseguro)**.

Eso es normal: es tu propio código, no una app de terceros.

Ya está. No hace falta publicar nada ni pagar nada.

---

## Paso 6 — Probar

1. Desde **otro correo** (no tu Gmail), mandá un mail a:
   `solutec.consultas@gmail.com`
2. En el asunto poné exactamente:
   `Consulta Solutec — Prueba`
3. Esperá hasta 5 minutos.

Debería pasar esto:

- el otro correo recibe una respuesta automática;
- a tu Gmail le llega un aviso con el resumen y un link de WhatsApp;
- el mail queda con la etiqueta `Solutec/IA-Respondido`.

---

## Si no pasa nada

Revisá en este orden:

1. ¿La clave `GEMINI_API_KEY` está bien copiada?
2. ¿Ejecutaste `instalarTrigger` y aceptaste los permisos?
3. ¿El asunto empieza con `Consulta Solutec`?
4. ¿El mail llegó a la casilla y no está en spam?

Si querés pausar el empleado, ejecutá una vez la función `pausarTrigger`.

---

## Lo que NO hace

No lee mensajes que te llegan directamente al WhatsApp. Solo responde consultas que llegan por correo con el asunto del formulario. Para leer WhatsApp hace falta otra configuración de Meta, que todavía no armamos.
