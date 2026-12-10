---
layout: page
title: Guía de estilo
section: Uso interno
permalink: /guia-estilo/
description: Ejemplos de todos los elementos que se pueden usar al escribir. Esta página no aparece en el menú y se puede borrar antes de compartir el sitio.
sitemap: false
---

## Títulos y texto

Un párrafo normal con **negrita**, *cursiva* y un [enlace](https://creativecommons.org/licenses/by/4.0/deed.es). Los títulos `##` y `###` ordenan la página.

### Un subtítulo

- Una lista con viñetas
- Otro elemento
  - Un elemento anidado

1. Una lista numerada
2. Segundo paso

## Recuadros pedagógicos

> **Idea clave:** para destacar la conclusión que no debe perderse.
{: .callout .idea}

> **Nota:** para aclaraciones o contexto adicional.
{: .callout .nota}

> **Ojo:** para advertencias o errores frecuentes.
{: .callout .alerta}

> Una cita simple, sin recuadro de color.

## Tabla

| Nivel | Qué verifica | Ejemplo |
|---|---|---|
| Bajo | Un dato declarado | Registro con correo |
| Medio | Un factor adicional | Clave más código |
| Alto | Identidad comprobada | Validación presencial |

## Figura con leyenda

<figure>
  <img src="{{ '/assets/img/favicon.svg' | relative_url }}" alt="Esquema de ejemplo" width="160">
  <figcaption>Figura 1. Esquema de ejemplo. Fuente: elaboración propia.</figcaption>
</figure>

## Código

```
git pull
git add .
git commit -m "Agrega sección de diagnóstico"
git push
```
