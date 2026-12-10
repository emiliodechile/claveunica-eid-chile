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

| Qué | Dónde |
|---|---|
| Datos del sitio (título, autor, licencia) | `_config.yml` |
| Menú y tarjetas de la portada | `_data/navigation.yml` |
| Páginas de contenido (Markdown) | `*.md` en la raíz |
| Estructura de las páginas | `_layouts/` y `_includes/` |
| Colores, tipografía y estilos | `assets/css/style.css` |
| Imágenes | `assets/img/` |
| Ejemplos de todos los recursos | `/guia-estilo/` en el sitio |

## Agregar una página nueva

1. Crear un archivo, por ejemplo `glosario.md`, con este encabezado:

   ```
   ---
   layout: page
   title: Glosario
   permalink: /glosario/
   description: Una frase que resuma la página.
   ---
   ```

2. Escribir el contenido debajo, en Markdown.
3. Para que aparezca en el menú, sumarla en `_data/navigation.yml`.

## Ver el sitio en el equipo (opcional)

Requiere Ruby. Después de instalarlo:

```
bundle install
bundle exec jekyll serve
```

y abrir http://localhost:4000/claveunica-eid-cl/

## Licencia

Textos originales bajo CC BY 4.0 (ver `LICENSE`).
