# cronzap-web-app

Landing page oficial de Cronzap: un sitio estático de una sola página que explica la app y
lleva a las descargas. Se publica en GitHub Pages desde este repositorio.

La identidad visual (verde `#007a51`, grises de iOS, radio de 12 px, tipografía del sistema)
viene de la app móvil: `../cronzap-mobile-app/src/global.css`.

La página es corta a propósito: cabecera con la marca, un hero con la propuesta de valor, la
captura de la app y los CTA de descarga, un bloque con los tres pasos de cómo funciona y un pie
mínimo.

## Stack

- [Astro](https://astro.build) 7: HTML estático, sin JavaScript en el cliente.
- [Tailwind CSS](https://tailwindcss.com) v4 vía `@tailwindcss/vite`, con los tokens de la app móvil.
- [Biome](https://biomejs.dev) para lint y formato.
- [bun](https://bun.sh) como gestor de dependencias, runner de scripts y de tests.
- GitHub Actions para compilar y desplegar en GitHub Pages.

## Scripts

| Comando           | Qué hace                                                                        |
| ----------------- | ------------------------------------------------------------------------------- |
| `bun install`     | Instala las dependencias.                                                       |
| `bun run dev`     | Servidor local en `http://localhost:4321`.                                      |
| `bun run build`   | Genera el sitio en `dist/`.                                                     |
| `bun run preview` | Sirve `dist/` como lo hará GitHub Pages (`/cronzap-web-app/`).                  |
| `bun run check`   | `astro check`: tipos de los componentes y de los tests.                         |
| `bun run lint`    | `biome check .` (formato y lint).                                               |
| `bun run assets`  | Regenera `public/favicon.png`, `public/apple-touch-icon.png` y `public/og.png`. |
| `bun test`        | Comprueba el HTML de `dist/` (hay que ejecutar `bun run build` antes).          |

## Estructura

```text
src/
├── assets/            # icono de la app, mascota y captura de pantalla del hero
├── components/        # Header, Hero (con los CTA), HowItWorks y Footer
├── config/site.ts     # textos y enlaces de descarga
├── layouts/           # BaseLayout: <head>, SEO, Open Graph y Twitter
├── pages/index.astro  # el hero y el bloque de los tres pasos
├── scripts/           # generador de los PNG de public/
└── styles/global.css  # tokens de Tailwind v4 (los de la app móvil)
tests/build.test.ts    # comprueba el HTML construido
public/                # favicon, Open Graph, robots.txt
```

## Descargas y tiendas

Los CTA de descarga viven todos en `src/config/site.ts`:

```ts
export const downloads = [
  {
    id: 'ios',
    label: 'Usar en iPhone',
    href: 'https://app.whareminder.com',
    hint: 'Ábrela en Safari y toca Compartir → Añadir a pantalla de inicio.',
  },
  { id: 'android', label: 'Próximamente en Android', href: null, hint: null },
]
```

- **iPhone**: la app es una PWA servida en <https://app.whareminder.com>. En Safari, Compartir →
  Añadir a pantalla de inicio la instala como una app.
- **Android**: todavía no hay APK, así que el botón aparece deshabilitado ("Próximamente en
  Android"), sin enlace. Cuando exista el APK, se pone su URL en `href` y el mismo componente lo
  dibuja como enlace, sin tocar el HTML.

## Despliegue

- `.github/workflows/deploy.yml` compila con bun y sube `dist/` con `actions/upload-pages-artifact`.
- Se despliega en cada `push` a `main` (y a mano con `workflow_dispatch`).
- En el repositorio: **Settings → Pages → Source: GitHub Actions**.
- La URL pública es `https://krizrome.github.io/cronzap-web-app/`.
- `astro.config.mjs` fija `site` y `base`; todo lo interno se resuelve con
  `import.meta.env.BASE_URL`, así que el sitio funciona bajo ese prefijo.
