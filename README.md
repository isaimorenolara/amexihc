# AMexIHC

Sitio público de la Asociación Mexicana de Interacción Humano-Computadora, publicado en [amexihc.vercel.app](https://amexihc.vercel.app/).

Los textos editables están en un solo archivo, `src/content/site.ts`. Las páginas leen ese archivo; no llevan fechas, personas ni enlaces escritos a mano.

## Ponerlo en marcha

```bash
npm install
npm run dev
```

El sitio abre en `http://localhost:5173/`.

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo. |
| `npm run build` | Comprueba TypeScript y genera `dist/`. |
| `npm run preview` | Sirve la carpeta generada. |
| `npm run lint` | Revisa el código con ESLint. |

`vercel.json` reescribe cualquier ruta a `index.html`, así que una dirección directa abre la página correcta.

## Cambiar un texto

1. Edita `src/content/site.ts`.
2. Recarga la página que lo muestra.
3. Si el cambio es una ruta nueva, síguela en [Agregar una página](#agregar-una-página).

Qué hay en ese archivo:

| Exportación | Qué controla |
| --- | --- |
| `nav` | Los cinco enlaces de la barra. |
| `boards` y `currentBoard` | Las mesas de 2011, 2013–2021 y la actual. |
| `mexihcEditions` | El archivo del congreso, de 2006 a 2026. |
| `journalIssue` | El número vigente de la revista y sus artículos. |
| `journalPartners` | Los índices del carrusel y el archivo de cada logo. |

No agregues una fecha, una persona, una sede o un enlace que no esté en la fuente de esa sección. Si el dato no existe, no lo inventes.

## Agregar una página

1. Crea el componente en `src/pages/`.
2. Añade su ruta, título y descripción al arreglo `pages` de `src/app/App.tsx`. La comparación es exacta: `/mexihc` y `/mexihc/sitio-del-congreso` son dos páginas.
3. Si debe verse en la barra, agrégala a `nav`. Una subruta de MexIHC no necesita ítem propio: el menú marca MexIHC cuando la ruta empieza por `/mexihc/`.
4. Enlázala con `toHref('/ruta')` desde `src/lib/url.ts`.
5. Añade la URL absoluta a `public/sitemap.xml`.

`/sitio-del-congreso` no es una página. `App.tsx` la reemplaza por `/mexihc/sitio-del-congreso`.

## Rutas

| Ruta | Qué muestra |
| --- | --- |
| `/` | La asociación, el congreso, la revista, el capítulo de ACM SIGCHI y el consejo en funciones. |
| `/mesa-directiva` | Consejo directivo, con una pestaña por periodo. |
| `/nuestras-iniciativas` | Congreso, revista y vinculación con la comunidad. |
| `/mexihc` | La conferencia. «Sitio del congreso» abre la página siguiente. |
| `/mexihc/sitio-del-congreso` | MexIHC 2026, ya concluida, a quién va dirigido y las ediciones desde 2006. |
| `/revista-aihc` | Número vigente, ficha de la revista y carrusel de índices. |

En el pie, **mexihc.org** abre `/mexihc/sitio-del-congreso`. En Enlaces, dentro de esa página, **AMexIHC** abre `https://amexihc.vercel.app/`. Cada edición del archivo abre su URL en `mexihc.org`. ACM, Facebook y X siguen fuera del sitio.

## Fuentes

| Dato | Fuente |
| --- | --- |
| Asociación, consejo e iniciativas | [amexihc.org](https://amexihc.org/) |
| Congreso y ediciones | [mexihc.org](https://www.mexihc.org/) |
| Revista, ISSN 2594-2352 y número vigente | [revistaaihc.mx](https://revistaaihc.mx/index.php/aihc) |

El número vigente es el vol. 11, núm. 1, publicado el 30 de noviembre de 2026. Desde ese número la publicación es continua. MexIHC 2026 es la undécima edición y ya concluyó.

El wordmark es el logotipo de amexihc.org. En el repositorio está el trazado `public/brand/logo.svg` y el PNG del que salió. Los iconos de la interfaz son SVG del repositorio.

## Tema

`src/theme/apple.ts` extiende el tema neutral de Astryx. Claro como apple.com, oscuro con los fondos del sistema. El acento es el del logotipo: `#10465c` en claro y `#8ec8d6` en oscuro.

El interruptor guarda `light` o `dark` en `localStorage`, con la clave `theme`. Sin valor, sigue al sistema. El cambio recorre los colores en 400 ms, igual que en el portafolio. Si el sistema pide menos movimiento, el cambio es inmediato. La tipografía es la del sistema; no hay webfonts.

## Stack

- [Vite](https://vite.dev/) y TypeScript
- [React](https://react.dev/) 19
- [Astryx](https://astryx.atmeta.com/) 0.7, con `@astryxdesign/core` y `theme-neutral`
- [transitions.dev](https://transitions.dev/) para el revelado de texto, el enlace «conocer», las pestañas del consejo, el menú y el interruptor de tema

`src/styles/motion.css` conserva esos snippets. No se reescriben.

## Repositorio

```text
amexihc-web
├── index.html
├── vercel.json
├── public
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── brand
│   │   ├── icon.svg
│   │   ├── logo.svg
│   │   ├── logo.png
│   │   ├── og.svg
│   │   ├── og.png
│   │   └── apple-touch-icon.png
│   └── partners
└── src
    ├── main.tsx
    ├── app/App.tsx
    ├── content/site.ts
    ├── lib/url.ts
    ├── theme/apple.ts
    ├── pages
    │   ├── HomePage.tsx
    │   ├── BoardPage.tsx
    │   ├── InitiativesPage.tsx
    │   ├── MexihcPage.tsx
    │   ├── CongressSitePage.tsx
    │   └── JournalPage.tsx
    ├── components
    │   ├── icons
    │   ├── layout
    │   └── motion
    └── styles
        ├── site.css
        └── motion.css
```

`src/lib/url.ts` fija el origen canónico en `https://amexihc.vercel.app`. Al cambiar de página, `App.tsx` actualiza el título, la descripción y las etiquetas Open Graph.
