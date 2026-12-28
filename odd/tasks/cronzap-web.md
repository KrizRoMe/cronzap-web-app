# Cronzap Web App

Official landing page of Cronzap, published on GitHub Pages from the private repository `cronzap-web-app`.
Source of truth for the product: the mobile app in `../cronzap-mobile-app` and its API in `../cronzap-api-app`.

## Specs

- S1 Identity: "Inspecciona mi aplicación móvil. Identifica su paleta de colores, tipografía, componentes y personalidad visual. Respeta su identidad visual." Use the skills "unslop de Erkam Yaman" (`~/.agents/skills/unslop-anything/SKILL.md`) and "impeccable" (`~/.agents/skills/impeccable/SKILL.md`).
- S2 Style: "Quiero una landing page profesional, minimalista y moderna." Avoid: "Diseños genéricos generados por IA. Gradientes innecesarios. Animaciones gratuitas. Efectos visuales excesivos. Secciones redundantes. Componentes decorativos sin propósito." "Prioriza tipografía, jerarquía visual, espacios, composición y diseño responsive."
- S3 Goal: "Cronzap permite programar y automatizar el envío de mensajes de WhatsApp." The web must let the visitor: "Comprender qué es Cronzap. Conocer sus funcionalidades. Entender cómo funciona. Visualizar la aplicación móvil. Descargar la aplicación para Android. Acceder a la descarga para iOS."
- S4 (rewritten by L5) "y la landing page, mas corta porfavor, usa las skills de impeccable porfavor, quiero que sea solo de una pagina la landing page nada mas". One short single-page landing: no section padding, no redundant blocks. It must still cover S3 (what it is, features, how it works, app visuals, Android/iOS download) compactly; FAQ and long feature lists are cut or folded into a few lines.
- S5 Truth: "No inventes funcionalidades. Inspecciona el código de la aplicación móvil."
- S6 Downloads: "Android: APK o Google Play, según disponibilidad. iOS: App Store o TestFlight, según disponibilidad. Si todavía no hay versiones publicadas, prepara los CTA con estados adecuados, sin inventar enlaces."
- S7 Quality: "Utiliza un stack moderno, ligero y mantenible." "Buena arquitectura de carpetas. Componentes reutilizables. SEO. Responsive design. Accesibilidad. Optimización de imágenes. Metadatos y Open Graph. Favicon e identidad visual. Código limpio y mantenible." "Evita dependencias innecesarias y abstracciones prematuras."
- S8 Pages: "Despliega la landing page utilizando GitHub Pages. Configura el build. Configura GitHub Actions. Automatiza los despliegues. Configura correctamente las rutas y assets."
- S9 Security: "No subas archivos .env, secretos, credenciales ni archivos sensibles."

## Tasks

- T1 (S1-S7, S9) Scaffold the Astro static site, identity, the seven sections, SEO/OG/favicon, checks — writer — done
- T2 (S8) GitHub Actions workflow for GitHub Pages and base path/asset config — writer — done
- T4 (S2, S4, S5) Shorten the landing into one compact page with the impeccable skill — writer — done
- T3 (S8) Create the private repo, push, enable Pages, verify public URL — parent — done (1331895, run 52178533391 success)

## Log

- L1 User request (verbatim, section 2-4): "Crea un proyecto independiente en: ./Personal/cronzap-web-app Será la página oficial de Cronzap. [...] Comprueba que mi plan permita utilizar GitHub Pages con repositorios privados. Si existe alguna restricción, comunícame el problema y no cambies la visibilidad del repositorio por tu cuenta."
- L2 Decision: Astro (static HTML, zero JS by default, first-class GitHub Pages support) + Tailwind CSS v4 to mirror the mobile app's Tailwind tokens (`src/global.css`). The user's earlier landing used Vite+React SPA; a static generator is better for SEO and weight.
- L3 Copy language: Spanish (same as the mobile app).
- L4 GitHub Free plan rejected Pages on a private repo (HTTP 422); the user chose to make the repo public. Live at https://krizrome.github.io/cronzap-web-app/.
- L5 User (verbatim): "y la landing page, mas corta porfavor, usa las skills de impeccable porfavor, quiero que sea solo de una pagina la landing page nada mas"
- L6 iOS distribution: PWA at https://app.whareminder.com (no App Store/TestFlight); the iOS CTA links to it with an "Añadir a pantalla de inicio" hint.
