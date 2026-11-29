# Solutec — Soluciones que conectan

Sitio web corporativo de **Solutec** — empresa de tecnología integral para PYMEs, comercios y emprendimientos. Usa el símbolo *Encaje* del branding original y el lema **Soluciones que conectan**.

## Ver el sitio

Abrí `index.html` en un navegador, o levantá un servidor local:

```bash
python -m http.server 8080
```

Luego entrá a `http://localhost:8080`.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura y secciones del sitio |
| `styles.css` | Diseño responsive, paleta y tipografías |
| `script.js` | Menú móvil, filtros, animaciones y formulario |
| `data.js` | Proyectos del portafolio (editar aquí) |
| `assets/logo-encaje.svg` | Símbolo Encaje recreado en SVG |
| `BRAND.md` | Tokens de marca y decisión de identidad |

## Cambiar los datos de contacto

Los datos de contacto ya son reales: email `solutec.consultas@gmail.com`, WhatsApp `+54 9 341 336-1923` (`https://wa.me/5493413361923`), nombre **Juan Saucedo** y ubicación **Rosario, Santa Fe, Argentina**. Están en `index.html` dentro de `#contacto` y el footer.

## Datos y formulario

No hay datos de ejemplo: no hay testimonios ni métricas inventadas. Los proyectos de `data.js` salen de los desarrollos relevados; los textos restantes son copia de marca, no cifras. El formulario no simula envíos: al completarlo se abre `mailto:solutec.consultas@gmail.com` con asunto y cuerpo cargados, y el usuario confirma el envío en su app de correo.

## Intro de entrada

En **cada carga** se muestra la animación del símbolo Encaje: el cuadrado y el círculo giran y se conectan con una onda de choque, aparece el wordmark letra por letra y el overlay se cierra como un iris. Para saltarla: `?nointro=1` al final de la URL (también se omite si el sistema tiene activado “reducir movimiento”).

## Navegación

Después de la intro queda visible una sola sección: **Soluciones**. No hay scroll general: para pasar a Proyectos, Cómo trabajamos, Nosotros o Contacto se usa el menú (o el botón *Ver soluciones*). Cada sección ocupa el viewport y tiene scroll interno si el contenido es largo. La URL refleja la sección activa con `#proyectos`, `#contacto`, etc.

## Identidad

- Lema: *Soluciones que conectan*
- Símbolo: cuadrado + círculo (Opción 3 — *Encaje*)
- Paleta: `#102744` · `#1769AA` · `#F4F7FA` · `#A9B8C8`
- Tipografías: **Manrope** (títulos) e **Inter** (textos), vía Google Fonts
- Línea corporativa: marino `#102744` como color principal, azul `#1769AA` como acento, blanco y gris para equilibrar; tipografía limpia y geométrica, diseño minimalista con espacios amplios.
