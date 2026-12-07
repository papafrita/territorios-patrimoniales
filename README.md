# Fundación Territorios Patrimoniales — sitio web

Sitio estático construido con [Astro](https://astro.build) a partir del boceto
`Territorios Patrimoniales – revisión.pdf`.

## Uso

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # verifica tipos y genera el sitio en dist/
npm run preview  # sirve dist/ localmente
```

Requiere Node 20.19 o superior.

## Dónde editar el contenido

| Contenido | Archivo |
| --- | --- |
| Navegación, correo, oficinas, redes, video destacado | `src/data/site.ts` |
| Visión, misión, valores, objetivos, cifras | `src/data/fundacion.ts` |
| Equipo fundador y colaborador | `src/data/equipo.ts` |
| Líneas de trabajo (Qué hacemos) | `src/data/lineas.ts` |
| Noticias y prensa (Actualidad) | `src/data/noticias.ts` |
| Documentos de transparencia | `src/data/transparencia.ts` |
| Instituciones amigas | `src/data/instituciones.ts` |
| Proyectos (una ficha por archivo) | `src/content/proyectos/*.md` |
| Publicaciones (una ficha por archivo) | `src/content/publicaciones/*.md` |

Las imágenes viven en `src/assets/` y Astro las optimiza (WebP y tamaños
responsivos) al compilar.

## Formulario de contacto

Copia `.env.example` a `.env` y define `PUBLIC_FORM_ENDPOINT` con un endpoint
compatible con Formspree, Getform o Basin. Sin endpoint, el formulario abre el
cliente de correo con el mensaje prellenado.

## Publicación (GitHub Pages)

Cada push a `main` compila y publica el sitio con
`.github/workflows/deploy.yml`. Como Pages sirve el sitio bajo una subruta, el
workflow define `SITE_URL` y `BASE_PATH`; los enlaces internos se escriben con
`url('/ruta')` de `src/lib/url.ts` para respetarla. La vista previa se publica
con `noindex` para no competir en buscadores con el sitio oficial.

El endpoint del formulario se configura como variable del repositorio
(`Settings → Secrets and variables → Actions → Variables`, nombre
`PUBLIC_FORM_ENDPOINT`).

## Sistema visual

- Paleta y tipografías de la guía "Tono y estilo": Newsreader (títulos),
  DM Sans (texto) y Space Mono (etiquetas).
- Los tokens están en `src/styles/global.css`. El naranjo de marca (`--c-accent`)
  se usa solo en elementos decorativos; para texto y botones se usan
  `--c-primary-strong` y `--c-primary-ink`, que cumplen contraste sobre el
  fondo arena.
