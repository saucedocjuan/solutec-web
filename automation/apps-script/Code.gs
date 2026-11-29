/**
 * SOLUTEC — Asistente de consultas por email
 *
 * Se ejecuta dentro de Google Apps Script, asociado a la cuenta
 * solutec.consultas@gmail.com. No se publica en el sitio ni expone claves.
 *
 * Flujo:
 * 1. El formulario del sitio abre un mail con asunto "Consulta Solutec — ...".
 * 2. El visitante lo envía y llega a la casilla.
 * 3. Cada 5 minutos, procesarConsultas() detecta el mail entrante.
 * 4. Gemini clasifica y redacta una respuesta sin inventar datos.
 * 5. Se responde al visitante por email.
 * 6. Se envía un aviso interno con resumen y un link para derivar por WhatsApp.
 */

const CONFIG = {
  buscar: 'is:unread subject:"Consulta Solutec"',
  etiquetaRespondido: 'Solutec/IA-Respondido',
  maxHilosPorEjecucion: 20,
  maxMensaje: 4000
};

/**
 * Creamos (o actualizamos) el disparador cada 5 minutos.
 * Ejecutar una sola vez desde el editor de Apps Script.
 */
function instalarTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(trigger => trigger.getHandlerFunction() === 'procesarConsultas')
    .forEach(trigger => ScriptApp.deleteTrigger(trigger));

  ScriptApp.newTrigger('procesarConsultas')
    .timeBased()
    .everyMinutes(5)
    .create();

  console.log('Trigger instalado: procesarConsultas cada 5 minutos.');
}

/** Permite quitar el disparador si se quiere pausar la automatización. */
function pausarTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(trigger => trigger.getHandlerFunction() === 'procesarConsultas')
    .forEach(trigger => ScriptApp.deleteTrigger(trigger));
  console.log('Trigger eliminado.');
}

function propiedad(nombre, valorPorDefecto) {
  return PropertiesService.getScriptProperties().getProperty(nombre) || valorPorDefecto;
}

function obtenerEtiqueta(nombre) {
  return GmailApp.getUserLabelByName(nombre) || GmailApp.createLabel(nombre);
}

/** Proceso principal. Pensado para ser idempotente: marca los hilos ya respondidos. */
function procesarConsultas() {
  const apiKey = propiedad('GEMINI_API_KEY', '');
  if (!apiKey) {
    console.error('Falta GEMINI_API_KEY en Propiedades del script.');
    return;
  }

  const modelo = propiedad('GEMINI_MODEL', 'gemini-2.5-flash');
  const emailAviso = propiedad('NOTIFY_EMAIL', Session.getActiveUser().getEmail());
  const numeroWhatsApp = propiedad('WHATSAPP_NUMBER', '5493413361923');
  const etiquetaHecho = obtenerEtiqueta(CONFIG.etiquetaRespondido);

  const hilos = GmailApp.search(CONFIG.buscar, 0, CONFIG.maxHilosPorEjecucion);
  console.log('Hilos encontrados: ' + hilos.length);

  hilos.forEach(hilo => {
    try {
      const mensajes = hilo.getMessages();
      const mensaje = mensajes[mensajes.length - 1];
      const remitente = mensaje.getFrom();

      // Evitamos respondernos a nosotros mismos o a nuestros propios avisos.
      if (/solutec\.consultas@gmail\.com/i.test(remitente)) {
        hilo.markRead();
        hilo.addLabel(etiquetaHecho);
        return;
      }

      const asunto = hilo.getFirstMessageSubject() || mensaje.getSubject() || '(sin asunto)';
      const cuerpo = (mensaje.getPlainBody() || '').slice(0, CONFIG.maxMensaje);

      const ia = analizarConGemini({ remitente, asunto, cuerpo }, apiKey, modelo);
      if (!ia) return;

      hilo.reply(construirRespuesta(ia.respuesta));
      enviarAvisoInterno({
        emailAviso,
        numeroWhatsApp,
        categoria: ia.categoria,
        resumen: ia.resumen,
        remitente,
        asunto,
        cuerpo
      });

      hilo.markRead();
      hilo.addLabel(etiquetaHecho);
      console.log('Respondido y etiquetado: ' + asunto);
    } catch (error) {
      console.error('No se pudo procesar un hilo: ' + error);
    }
  });
}

/** Llama a Gemini y espera un JSON estricto. */
function analizarConGemini(datos, apiKey, modelo) {
  const instrucciones = [
    'Sos el asistente de SOLUTEC, empresa de tecnología para pequeñas y medianas empresas.',
    'Trabajás con tres áreas: Sistemas de gestión, Software a medida y Desarrollo web.',
    'Clasificá la consulta en una de esas tres áreas, o en "Otro" si no corresponde.',
    'Redactá una respuesta breve, profesional, en español rioplatense y sin tecnicismos innecesarios.',
    'No inventes datos, precios, plazos, testimonios ni capacidades que no están en la consulta.',
    'No pidas datos sensibles ni documentos.',
    'Generá también un resumen interno de una o dos líneas para el equipo de SOLUTEC.',
    'Devolvé SOLO un JSON válido con exactamente estas claves: categoria, respuesta, resumen.',
    '',
    'De: ' + datos.remitente,
    'Asunto: ' + datos.asunto,
    'Mensaje:',
    datos.cuerpo
  ].join('\n');

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
    encodeURIComponent(modelo) + ':generateContent?key=' + encodeURIComponent(apiKey);

  const payload = {
    contents: [{ role: 'user', parts: [{ text: instrucciones }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.4,
      maxOutputTokens: 800
    }
  };

  const respuesta = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  const codigo = respuesta.getResponseCode();
  if (codigo < 200 || codigo >= 300) {
    console.error('Gemini devolvió ' + codigo + ': ' + respuesta.getContentText());
    return null;
  }

  try {
    const json = JSON.parse(respuesta.getContentText());
    const texto = json.candidates[0].content.parts[0].text
      .replace(/^```json\s*/i, '')
      .replace(/```\s*$/, '')
      .trim();
    const resultado = JSON.parse(texto);

    return {
      categoria: String(resultado.categoria || 'Otro').trim(),
      respuesta: String(resultado.respuesta || '').trim(),
      resumen: String(resultado.resumen || '').trim()
    };
  } catch (error) {
    console.error('No se pudo interpretar la respuesta de Gemini: ' + error);
    return null;
  }
}

function construirRespuesta(textoIA) {
  return [
    'Hola, gracias por contactar a SOLUTEC.',
    '',
    textoIA,
    '',
    'Si querés, respondé este mail y seguimos la conversación por acá.',
    '',
    'SOLUTEC',
    'Piezas que encajan'
  ].join('\n');
}

/** Aviso interno: email + link listo para derivar la consulta por WhatsApp. */
function enviarAvisoInterno(datos) {
  const textoWhatsApp = [
    'Nueva consulta de SOLUTEC · ' + datos.categoria,
    '',
    datos.resumen,
    '',
    'De: ' + datos.remitente,
    'Asunto: ' + datos.asunto
  ].join('\n');

  const linkWhatsApp = 'https://wa.me/' + encodeURIComponent(datos.numeroWhatsApp) +
    '?text=' + encodeURIComponent(textoWhatsApp);

  const cuerpo = [
    'Nueva consulta recibida y respondida automáticamente.',
    '',
    'Categoría: ' + datos.categoria,
    'Resumen: ' + datos.resumen,
    'Remitente: ' + datos.remitente,
    'Asunto: ' + datos.asunto,
    '',
    'Mensaje original:',
    datos.cuerpo,
    '',
    'Derivar por WhatsApp:',
    linkWhatsApp
  ].join('\n');

  MailApp.sendEmail({
    to: datos.emailAviso,
    subject: 'Nueva consulta · ' + datos.categoria + ' · ' + new Date().toLocaleDateString('es-AR'),
    body: cuerpo
  });
}
