# Identidad Digital en Chile · sitio del TFM

Sitio publicado con GitHub Pages (Jekyll):
https://emiliodechile.github.io/claveunica-eid-cl/

## Rutina de trabajo (igual en todos los equipos)

```
git pull                      # al empezar: traer lo último
# ...editar archivos...
git add .
git commit -m "Qué cambié"
git push                      # el sitio se republica en 1–2 minutos
```

Primera vez en un equipo nuevo:

```
git clone https://github.com/emiliodechile/claveunica-eid-cl.git
git config --global user.name "Tu nombre"
git config --global user.email "tu-correo-de-github"
```

## Cómo se organiza

El sitio tiene dos caminos: **El trabajo (TFM)** y **Aportes y participación**, más la página **Sobre el autor**.

| Qué | Dónde |
|---|---|
| Datos del sitio (título, autor, licencia) | `_config.yml` |
| Menú, submenús, tarjetas de portada y enlaces Anterior/Siguiente | `_data/navigation.yml` |
| Páginas del TFM | `tfm/*.md` (URL `/tfm/...`) |
| Páginas de aportes y participación | `aportes/*.md` (URL `/aportes/...`) |
| Portada y "Sobre el autor" | `index.md` y `sobre.md` |
| Estructura de las páginas | `_layouts/` y `_includes/` |
| Colores, tipografía y estilos | `assets/css/style.css` (colores al inicio, bloques `:root`) |
| Imágenes | `assets/img/` |
| Ejemplos de todos los recursos | `/guia-estilo/` en el sitio |

## Agregar una página nueva a un camino

1. Crear el archivo en la carpeta del camino, por ejemplo `aportes/charla-2025.md`:

   ```
   ---
   layout: page
   title: Charla 2025
   section: Aportes · Charla
   permalink: /aportes/charla-2025/
   description: Una frase que resuma la página.
   ---
   ```

2. Escribir el contenido debajo, en Markdown.
3. Sumarla en `_data/navigation.yml`, dentro de `paginas` del camino que corresponda
   (con `title`, `url`, `tag` y `blurb`). Con eso aparece en el submenú, en las tarjetas y en Anterior/Siguiente.

Si el texto de `description` o `title` lleva dos puntos (`:`), escribirlo entre comillas simples.

## Ver el sitio en el equipo (opcional)

Requiere Ruby. Después de instalarlo:

```
bundle install
bundle exec jekyll serve
```

y abrir http://localhost:4000/claveunica-eid-cl/

## Licencia

Textos originales bajo CC BY 4.0 (ver `LICENSE`).
