# Solutec — Piezas que encajan

Sitio web corporativo de **Solutec**, con identidad visual Opción 3 (*Encaje*) del branding original y portafolio de los sistemas desarrollados.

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

Los datos actuales son **de ejemplo** (`hola@solutec.com.ar`, `+54 11 5555-0142`, etc.). Reemplazarlos en `index.html` dentro de la sección `#contacto` y el footer.

## Intro de entrada

En **cada carga** se muestra la animación del símbolo Encaje: las piezas giran y encajan con una onda de choque, aparece el wordmark letra por letra y el overlay se cierra como un iris. Para saltarla: `?nointro=1` al final de la URL (también se omite si el sistema tiene activado “reducir movimiento”).

## Entrada

Después de la intro, la primera pantalla muestra únicamente **Soluciones** con una línea de presentación y el botón *Ver soluciones*. El header y el resto de las secciones aparecen al scrollear.

## Identidad

- Paleta: `#102744` · `#1769AA` · `#F4F7FA` · `#A9B8C8`
- Tipografías: **Manrope** (títulos) e **Inter** (textos), vía Google Fonts
- Eslogan: *Piezas que encajan*
