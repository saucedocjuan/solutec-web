# Solutec — Piezas que encajan

Sitio web corporativo de **Solutec**, empresa de tecnología orientada al desarrollo de soluciones digitales para pequeñas y medianas empresas. Usa el símbolo *Encaje* del branding original, el lema **Piezas que encajan** y el mensaje **Tecnología para empresas que buscan avanzar**.

## Ver el sitio

Abrí `index.html` en un navegador, o levantá un servidor local:

```bash
python -m http.server 8080
```

Luego entrá a `http://localhost:8080`.

Público: `https://saucedocjuan.github.io/solutec-web/`

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura y secciones del sitio |
| `styles.css` | Diseño responsive, paleta y tipografías |
| `script.js` | Menú móvil, filtros, animaciones y formulario |
| `data.js` | Proyectos del portafolio (editar aquí) |
| `assets/logo-encaje.svg` | Símbolo Encaje recreado en SVG con la paleta vigente |
| `BRAND.md` | Marca, posicionamiento y tokens de identidad |

## Propuesta y servicios

- **Portada:** Piezas que encajan · Tecnología para empresas que buscan avanzar.
- **Especialización:** Sistemas de gestión · Software a medida · Desarrollo web.
- **Quiénes somos:** presentación institucional, sin afirmaciones de estructura de equipo que no existe.
- **Portafolio:** se muestran tres desarrollos propios con problema → solución → resultado verificable del software, en HTML estático. No hay clientes, testimonios ni cifras inventadas; el listado completo filtrable sale de `data.js`.
- **Metodología:** cuatro etapas concretas, sin promesas de acompañamiento continuo ni resultados desde la primera entrega.

## Cambiar los datos de contacto

Los datos de contacto ya son reales: email `solutec.consultas@gmail.com`, WhatsApp `+54 9 341 336-1923` (`https://wa.me/5493413361923`), nombre **Juan Saucedo** y ubicación **Rosario, Santa Fe, Argentina**. Están en `index.html` dentro de `#contacto` y el footer.

## Datos y formulario

No hay datos de ejemplo: no hay testimonios ni métricas inventadas. Los proyectos de `data.js` salen de los desarrollos relevados; los textos restantes son copia de marca, no cifras. El formulario no simula envíos: al completarlo se abre `mailto:solutec.consultas@gmail.com` con asunto y cuerpo cargados, y el usuario confirma el envío en su app de correo.

## Automatización opcional con IA

Hay una automatización separada, sin costo fijo, en [`automation/apps-script/`](automation/apps-script/). Si es la primera vez, empezá por [`INICIO-RAPIDO.md`](automation/apps-script/INICIO-RAPIDO.md). Usa **Google Apps Script + Gemini** sobre `solutec.consultas@gmail.com`: cuando llega una consulta con asunto `Consulta Solutec`, clasifica el mensaje, responde al visitante por email y te envía un aviso interno con resumen y un link `wa.me` para derivarla por WhatsApp. Las claves se guardan en propiedades del script, nunca en el sitio.

El sitio sigue siendo estático: el formulario abre el correo con la consulta cargada. Esta automatización no se ejecuta desde GitHub Pages.

## Intro de entrada

En **cada carga** se muestra la animación del símbolo Encaje: el cuadrado y el círculo giran y se conectan con una onda de choque, aparece el wordmark letra por letra y el overlay se cierra como un iris. Para saltarla: `?nointro=1` al final de la URL (también se omite si el sistema tiene activado “reducir movimiento”).

## Navegación

Después de la intro queda visible una sola sección: **Soluciones**. No hay scroll general: para pasar a Proyectos, Cómo trabajamos, Nosotros o Contacto se usa el menú (o el botón *Ver soluciones*). Cada sección ocupa el viewport y tiene scroll interno si el contenido es largo. La URL refleja la sección activa con `#proyectos`, `#contacto`, etc.

## Identidad

- Lema: *Piezas que encajan*
- Símbolo: cuadrado + círculo (Opción 3 — *Encaje*)
- Paleta: `#14243A` (azul institucional) · `#315B82` (azul secundario) · `#F5F6F8` (gris institucional) · `#FFFFFF` (blanco)
- Tipografías: **Manrope** (títulos y encabezados) e **Inter** (textos, descripciones y navegación), vía Google Fonts
- Estilo: limpio pero no vacío, composiciones editoriales, tipografía protagonista, reglas finas, espacios amplios, animaciones discretas y transiciones suaves
- Material visual: solo capturas reales de desarrollos propios, sin fotos de stock ni imágenes inventadas
