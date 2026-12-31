# AMexIHC

Sitio público de la Asociación Mexicana de Interacción Humano-Computadora, publicado en [amexihc.vercel.app](https://amexihc.vercel.app/).

Los textos editables están en un solo archivo, `src/content/site.ts`. Las páginas leen ese archivo; no llevan fechas, personas ni enlaces escritos a mano.

## Ponerlo en marcha

Necesitas Node.js 22.13 o posterior.

```bash
npm install
npm run dev
```

El sitio abre en `http://localhost:5173/`.

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo. |
| `npm run build` | Comprueba el tema y TypeScript, y genera `dist/` con un HTML por página. |
| `npm run theme` | Regenera `src/theme/escala.*` después de editar `src/theme/escala.source.ts`. |
| `npm run preview` | Sirve la carpeta generada. |
| `npm run lint` | Revisa el código con ESLint. |

`scripts/prerender.mjs` escribe cada página como HTML, con su título, descripción y etiquetas Open Graph. Los buscadores y las vistas previas las leen sin ejecutar JavaScript. Una dirección que no existe recibe `404.html` con código 404 y `noindex`.

## Cambiar un texto

1. Edita `src/content/site.ts`.
2. Recarga la página que lo muestra.
3. Si el cambio es una ruta nueva, síguela en [Agregar una página](#agregar-una-página).

Qué hay en ese archivo:

| Exportación | Qué controla |
| --- | --- |
| `nav` e `initiativesNav` | Los cinco enlaces de la barra y el segundo nivel del menú del teléfono. |
| `footerPages`, `footerSites` y `social` | Los enlaces y las redes del pie. |
| `boards` y `currentBoard` | Las mesas de 2011, 2013–2021 y la actual. La actual también sale en el inicio. |
| `mexihcEditions` | Las ediciones del congreso, con sede y fechas. De ahí salen la escala del inicio, la tabla de Iniciativas, el mapa y el archivo. Una sede nueva necesita sus coordenadas en `src/components/congress/Venues.tsx`. |
| `journalIssue` | El número vigente de la revista y sus artículos. |
| `journalIssues` | Todos los números. No hay registro de 2017 ni 2019: esos años quedan vacíos hasta verificarlos. |
| `journalPartners` | Los índices que incluyen la revista, con su enlace y su logo. |

No agregues una fecha, una persona, una sede o un enlace que no esté en la fuente de esa sección. Si el dato no existe, no lo inventes.

## Agregar una página

1. Crea el componente en `src/pages/`.
2. Añade su ruta, título y descripción al arreglo `pages` de `src/app/pages.tsx`. La comparación es exacta: `/mexihc` y `/mexihc/sitio-del-congreso` son dos páginas.
3. Si debe verse en la barra, agrégala a `nav`. Una subruta de MexIHC no necesita ítem propio: el menú marca MexIHC cuando la ruta empieza por `/mexihc/`.
4. Envuelve el contenido en `Frame`, de `src/components/layout`. Cada sección lleva la clase `banda` y una propia en el CSS de su área, dentro de `src/styles`.
5. Enlázala con `toHref('/ruta')` desde `src/lib/url.ts`. El clic cambia de página sin recargar.
6. Añade la URL absoluta a `public/sitemap.xml`.

`/sitio-del-congreso` no es una página. `vercel.json` la redirige a `/mexihc/sitio-del-congreso`; en desarrollo no hay redirección.

## Rutas

| Ruta | Qué muestra |
| --- | --- |
| `/` | La escala 2006–2026, que se recorre año por año; el número vigente, y quién ocupa cada cargo del consejo. |
| `/mesa-directiva` | La mesa actual, las dos anteriores y quiénes han estado en más de una. |
| `/nuestras-iniciativas` | Congreso y revista, y la tabla completa de los 21 años con filtro. |
| `/mexihc` | La conferencia, el mapa de sus sedes, qué se presenta y a quién reúne. |
| `/mexihc/sitio-del-congreso` | MexIHC 2026, ya concluida, a quién va dirigido y las ediciones desde 2006. |
| `/revista-aihc` | Los volúmenes en un estante, el número vigente, qué publica, quién la edita y sus índices. |

En el pie, **Ediciones del congreso** abre `/mexihc/sitio-del-congreso`. Cada edición del archivo abre su URL en `mexihc.org`. Los enlaces a otros sitios se abren en otra pestaña. Los del pie se editan en `src/content/site.ts`.

## Fuentes

| Dato | Fuente |
| --- | --- |
| Asociación, consejo e iniciativas | [amexihc.org](https://amexihc.org/) |
| Congreso y ediciones | [mexihc.org](https://www.mexihc.org/) |
| Revista, ISSN 2594-2352 y número vigente | [revistaaihc.mx](https://revistaaihc.mx/index.php/aihc) |

El número vigente es el vol. 11, núm. 1, publicado el 30 de noviembre de 2026. Desde ese número la publicación es continua. MexIHC 2026 es la undécima edición y ya concluyó.

El wordmark es el logotipo de amexihc.org. En el repositorio está el trazado `public/brand/logo.svg` y el PNG del que salió. Los iconos de la interfaz son SVG del repositorio. Los logos de los índices de la revista están en `public/partners` y se asignan en `journalPartners`, dentro de `src/content/site.ts`.

## Diseño

Todas las páginas usan la dirección «Veinte años a escala», sin fotos ni capturas: lo visual sale de los datos.

| Parte | Dónde |
| --- | --- |
| Tema: colores y letra | `src/theme/escala.source.ts` |
| Estilos | `src/styles`, un archivo por área |
| Transiciones | `src/styles/transitions.css` y `view-transitions.css` |
| Encabezado, menú y pie | `src/components/layout` |
| Datos por año | `src/content/years.ts` |

Los archivos `src/theme/escala.*` generados no se editan; el build falla si están atrasados. Cada carril de la escala tiene un color: congreso `#10465c` y revista `#8ec8d6`, iguales en claro y oscuro.

Los grupos se separan con espacio, tamaño y color, no con líneas. Solo llevan líneas entre renglones la tabla de Iniciativas y, desde 48rem de ancho, las ediciones anteriores: ahí ayudan a seguir el renglón.

La letra es San Francisco en los dispositivos Apple, que ya la traen, e [Inter](https://rsms.me/inter/) en los demás. Inter está en `public/fonts` con su licencia OFL y solo se descarga donde hace falta. El peso de la letra distingue los años con congreso.

Los iconos están en `src/components/ui/Icon.tsx`. Los de Facebook y X vienen de [Simple Icons](https://simpleicons.org/) (CC0). En el teléfono, el menú ocupa toda la pantalla (`Menu.tsx`) e Iniciativas abre un segundo nivel.

Los cambios de página y de tema pasan por `src/lib/transition.ts`. La página nueva entra desde la derecha si va después en el menú y desde la izquierda si va antes.

`LineSidebar`, `RubberSegment` y `LogoLoop`, en `src/components/ui`, son adaptaciones de [React Bits](https://reactbits.dev) (MIT con Commons Clause). No requieren dependencias. Los estados del mapa (`mexico.ts`) vienen de [Natural Earth](https://www.naturalearthdata.com/), de dominio público.

El botón de sol y luna guarda `light` o `dark` en `localStorage`, con la clave `theme`. Sin valor, sigue al sistema.

## Stack

- [Vite](https://vite.dev/) y TypeScript
- [React](https://react.dev/) 19
- [Astryx](https://astryx.atmeta.com/) 0.7, con `@astryxdesign/core` y `theme-neutral`
- [transitions.dev](https://transitions.dev/) para los cambios de página, el menú, el cambio de año, el icono del tema, el estante de volúmenes, los enlaces y los botones

`src/styles/transitions.css` conserva esos snippets sin cambios, con su regla para movimiento reducido.

## Repositorio

```text
amexihc-web
├── index.html
├── vercel.json
├── .github/workflows/react-doctor.yml
├── scripts/prerender.mjs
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
│   ├── fonts
│   └── partners
└── src
    ├── main.tsx
    ├── entry-server.tsx
    ├── app
    │   ├── App.tsx
    │   ├── Root.tsx
    │   └── pages.tsx
    ├── content
    │   ├── site.ts
    │   └── years.ts
    ├── pages
    │   ├── HomePage.tsx
    │   ├── BoardPage.tsx
    │   ├── InitiativesPage.tsx
    │   ├── MexihcPage.tsx
    │   ├── CongressSitePage.tsx
    │   ├── JournalPage.tsx
    │   └── NotFoundPage.tsx
    ├── components
    │   ├── layout      Frame, Header, Menu, Footer, ThemeButton
    │   ├── ui          Icon, More, LineSidebar, LogoLoop, RubberSegment
    │   ├── timeline    YearScale, YearTable
    │   ├── congress    Venues, mexico
    │   └── journal     LatestArticles, VolumeShelf
    ├── hooks
    │   └── useEnter.ts
    ├── lib
    │   ├── navigation.ts
    │   ├── themeMode.ts
    │   ├── transition.ts
    │   └── url.ts
    ├── styles
    │   ├── index.css               orden de la cascada
    │   ├── base.css                variables, letra y piezas comunes
    │   ├── layout.css              encabezado, menú y pie
    │   ├── home.css                inicio
    │   ├── board.css               consejo
    │   ├── initiatives.css         iniciativas y tabla por año
    │   ├── congress.css            MexIHC y ediciones
    │   ├── journal.css             revista
    │   ├── transitions.css         snippets de transitions.dev
    │   └── view-transitions.css    cambio de página
    └── theme
        └── escala.source.ts y escala.*
```

### Dónde va cada cosa

- **`pages`:** una página por ruta. Arma las secciones; las fechas, personas y enlaces vienen de `content`.
- **`components/ui`:** piezas que no conocen el contenido de AMexIHC. Si necesitan estilos propios, su CSS va al lado y se agrega a `styles/index.css`.
- **`components/layout`:** lo que rodea a todas las páginas.
- **`components/timeline`, `congress` y `journal`:** piezas de cada tema. Si algo solo se usa en una página y es corto, se queda en la página.
- **`hooks` y `lib`:** hooks de interfaz, y navegación, tema y rutas.
- **`content`:** textos, personas, fechas y enlaces.

Los componentes y sus archivos llevan nombre en inglés con `PascalCase`; el resto, `camelCase`. Las clases de CSS están en español. Un CSS nuevo se importa en `styles/index.css`, no en el componente: así el HTML de cada página sale con todos los estilos.

`src/lib/url.ts` fija el origen canónico en `https://amexihc.vercel.app`. Al cambiar de página, `App.tsx` actualiza el título, la descripción y las etiquetas Open Graph.

`.gitignore` deja fuera lo que se genera (`dist/`), los secretos (`.env`), las herramientas de los agentes y `docs/`, con notas y capturas locales. Nada de eso hace falta para compilar el sitio.
