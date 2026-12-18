# DespachitoLabs web

Web estática de DespachitoLabs hecha con Hugo. El workflow `.github/workflows/pages.yml` la
publica en GitHub Pages con cada push a `main`. Las tareas van en el board de DespachitoLabs
(`DespachitoLabs/DespachitoLabs`, Project #9), no en issues de este repo.

## Estructura

- `content/<idioma>/`: un árbol por idioma (`en`, `es`) con las mismas rutas. Una página sin
  traducción solo aparece en su idioma.
- `content/<idioma>/apps/<app>/`: una sección por app. `_index.md` es la ficha (front matter
  `tagline`, `platforms`, `icon`, `screenshots`, `appStoreURL`, `weight`); `privacy.md` y `support.md` son las páginas que
  pide la App Store. `appStoreURL` vacío muestra «Próximamente».
- Las imágenes de cada app van en `static/apps/<app>/`, compartidas por todos los idiomas.
  `icon` es la ruta del icono (el `AppIcon.icns` de la app compilada para el Mac, pasado a PNG de
  512 px) y `screenshots` una lista de `{src, alt}`, con el `alt` traducido en cada idioma.
- Una app que aún no ha salido lleva `draft: true` en sus tres archivos y en todos los idiomas:
  no se publica. Para verla en local: `hugo server -D`.
- `layouts/`: plantillas (estructura de Hugo 0.146 o posterior). `section.html` pinta la ficha de
  una app si tiene `tagline` y, si no, la lista de apps. `i18n/<idioma>.toml` guarda los textos de
  las plantillas.
- `static/style.css`: todo el estilo, con modo claro y oscuro.
- `hugo.toml`: idiomas, `params.email` (el contacto de todas las páginas) y `baseURL`. El workflow
  sustituye `baseURL` por la dirección real de Pages.

## Añadir un idioma

1. Un bloque `[languages.<código>]` en `hugo.toml` con `label`, `locale`, `contentDir` y `weight`.
2. `i18n/<código>.toml` con las mismas claves que `i18n/en.toml`.
3. `content/<código>/` con las mismas rutas que `content/en/`.

## Comprobar

`hugo --gc --minify -d <carpeta temporal>` debe terminar sin `WARN` ni `ERROR`. Antes de pedir
revisión de un cambio visual, abre `hugo server` y míralo en modo claro y oscuro y en un ancho
de móvil.

## Privacidad

Las políticas de privacidad describen lo que hace cada app de verdad. Antes de cambiar una, revisa
en el repo de la app su `PrivacyInfo.xcprivacy`, los permisos que pide y qué datos salen del
dispositivo. Un cambio en esos datos de la app obliga a actualizar su política y su `lastmod`.
