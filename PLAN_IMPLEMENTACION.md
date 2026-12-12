# Plan de implementación — Salinas 4x4 Experience

**Proyecto:** landing page del tour «Salinas 4x4 Experience by Lonko Hostal» (Arequipa, Perú)
**Fecha:** 2026-12-12
**Estado:** 🟢 Fases técnicas 0, 2, 3, 4, 5 y 6 ejecutadas · 🟢 Reserva WhatsApp, dominio y fotos locales · 🟢 Español por defecto + EN/FR/DE con banderas · 🟡 pendiente datos de contacto restantes y revisión de traducciones
**Responsables:** Dev (código) · Dueño (datos, fotos, dominio)

---

## 1. Resumen ejecutivo

El sitio estaba terminado en diseño y contenido, pero no era lanzable por tres motivos:

1. **El canal de reserva está desactivado**: `whatsappNumber` está vacío y todos los CTA muestran «coming soon».
2. **Las fotos viven en el CDN de Lovable** (`/__l5e/assets-v1/...`), no en el repositorio. Fuera de Lovable dan 404. → **Resuelto**: recuperadas del sitio antiguo y servidas desde `public/images/`.
3. **Faltaba SEO básico**: sin `og:image`, sin datos estructurados, sin canonical.

En esta sesión se resolvió todo lo que no depende del dueño:

- Repositorio git inicializado y baseline verificado.
- SEO completo: `og:image` generada, tarjetas OG/Twitter, JSON-LD `TouristTrip` + `Offer` + `FAQPage`, canonical y `og:url` absolutas, `sitemap.xml` y `robots.txt`.
- **Reserva activada**: WhatsApp `+51 967 747 733` con mensaje pre-rellenado por idioma.
- **Dominio activo**: `https://www.tourlagunadesalinas.com` en canonical, OG, JSON-LD y sitemap.
- Limpieza: 46 componentes shadcn sin uso y **121 paquetes** eliminados.
- Accesibilidad: menú móvil, skip-link, foco visible, control de pausa del carrusel, `alt` descriptivos.
- Tests ampliados de 13 a **24** y build de producción verificado con HTML renderizado.
- Español por defecto y traducciones completas a inglés, francés y alemán, con selector de banderas, persistencia y metadatos sincronizados.

Queda **pendiente**: email/teléfono/redes, datos operativos del tour (desayuno, recogida, grupos), revisión de la traducción y páginas legales/analítica.

---

## 2. Principios de ejecución (no negociables)

1. **No inventar datos.** Ni teléfono, ni precios, ni horarios, ni punto de recogida. Lo desconocido se muestra como «to be confirmed» o se deja deshabilitado.
2. **Copy y test se mueven juntos.** Los hechos oficiales están fijados en `src/test/content.test.ts` (S/ 90, S/ 6, 5:30–5:45, ~13:00, cancelación <24 h, pago total). Cambiar copy exige cambiar el test en el mismo commit.
3. **No reescribir historial publicado.** El proyecto sincroniza con Lovable/GitHub: nada de `force push`, `rebase` ni `amend` sobre commits ya publicados.
4. **Verde antes de avanzar.** Cada fase termina con `test` + `build` + `lint` en verde.
5. **Un solo lugar por dato.** Copy en `src/content/<lang>.ts`, contacto en `src/content/site.ts`, fotos en `src/content/images.ts`.

---

## 3. Estado actual verificado (2026-12-12)

| Área          | Estado                                                                     | Evidencia                                     |
| ------------- | -------------------------------------------------------------------------- | --------------------------------------------- |
| Framework     | TanStack Start + React 19 + Tailwind 4                                     | `package.json`, `vite.config.ts`              |
| Rutas         | 1 sola (`/`)                                                               | `src/routes/index.tsx`                        |
| Secciones     | 12 bloques completos                                                       | `src/components/site/*`                       |
| Copy          | Inglés centralizado, tono correcto                                         | `src/content/en.ts`                           |
| i18n          | **ES (default) + EN + FR + DE**, banderas, persistencia y paridad testeada | `src/content/*.ts`, `src/content/index.ts`    |
| Reserva       | WhatsApp **activo** (`+51 967 747 733`) con mensaje por idioma             | `src/content/site.ts`                         |
| Contacto      | WhatsApp visible en el footer; email, teléfono y redes vacíos              | `src/content/site.ts`                         |
| Fotos         | 10 fotos + logo locales en `public/images/`, sin CDN                       | `src/content/images.ts`, `public/images/`     |
| SEO           | `og:image` absoluta + JSON-LD + canonical + sitemap                        | `src/routes/__root.tsx`, `public/sitemap.xml` |
| Tests         | 4 archivos, **27 casos**                                                   | `src/test/*`                                  |
| Git           | Repositorio local, commit baseline `949d0fc`                               | `.git`                                        |
| Dependencias  | Instaladas, **121 paquetes podados**                                       | `node_modules`, `package.json`                |
| Código muerto | **0** componentes UI sin uso                                               | `src/components/ui` eliminado                 |

### Verificación ejecutada

| Comando         | Resultado                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------- |
| `npm test`      | ✅ 4 archivos, 27 tests                                                                       |
| `npm run build` | ✅ exit 0 (worker `salinas-4x4-experience`)                                                   |
| `npm run lint`  | ✅ 0 errores, 1 warning (`LanguageProvider` exporta hook + componente)                        |
| SSR renderizado | ✅ HTTP 200, canonical y `og:image` absolutas, `wa.me/51967747733`, sitemap y robots servidos |

---

## 4. Backlog por fases

### Fase 0 — Puesta en marcha y baseline · ✅ Hecha

- [x] `git init` + commit del snapshot original (`949d0fc`).
- [x] Instalar dependencias (`npm.cmd install`, con caché dentro del workspace).
- [x] Ejecutar `test`, `build` y `lint` y registrar el resultado.
- [x] Documentar el límite del entorno: el sandbox bloquea los subprocesos de Vite (`EPERM`), así que test/build requieren ejecutarse fuera del sandbox o con permisos ampliados.

**Aceptación:** los tres comandos en verde. ✅

### Fase 1 — Datos del negocio · 🟢 WhatsApp activo · 🟡 resto pendiente

- [x] `whatsappNumber` en `src/content/site.ts` → `51967747733` (`+51 967 747 733`).
- [x] Invertir el test de «coming soon» → exige `enabled: true`, URL `wa.me` y mensaje localizado.
- [x] WhatsApp visible y enlazado en el footer.
- [ ] Email, teléfono, Instagram y Facebook.
- [ ] Completar: punto de recogida, días de operación, mínimo/máximo de grupo, precio del desayuno, precio de aguas termales, tarifas USD / niños / privado, hora exacta de cada parada.
- [ ] Reescribir los «to be confirmed» en `en.ts`/`es.ts` y actualizar `content.test.ts`.

**Aceptación:** ningún CTA deshabilitado (✅) y ningún «to be confirmed» que el dueño ya haya confirmado (pendiente).

### Fase 2 — Fotos locales · ✅ Hecha

- [x] Recuperar los originales del repositorio antiguo (`legacy/assets`, `legacy/images`).
- [x] Optimizar a máximo 2000 px y JPEG q82 en `public/images/`.
- [x] Actualizar `src/content/images.ts` a rutas locales y el logo en header/footer.
- [x] `4x4-stone-forest.jpg` no existía: el primer slide usa ahora `hero-salar.jpg` con su `alt` corregido.
- [x] Test de fotografía: 10 rutas `/images/*.jpg` únicas y verificación de que cada archivo existe.
- [x] Eliminar `src/assets/*.asset.json` y `placeholder.svg`.

**Aceptación:** todas las fotos se sirven desde el propio sitio (HTTP 200). ✅

### Fase 3 — SEO y compartibilidad · ✅ Hecha

- [x] `og:image` 1200×630 generada (`public/og.jpg`, script reproducible en `scripts/generate-og.py`).
- [x] `twitter:image`, `og:image:alt`, `og:site_name`, `og:locale`.
- [x] JSON-LD `TouristTrip` + `Offer` (90 PEN) + `FAQPage`, construido desde `en.ts`.
- [x] `canonical` y `og:url` absolutas con `https://www.tourlagunadesalinas.com`.
- [x] `sitemap.xml` (`public/sitemap.xml`) y `robots.txt` con `Sitemap:`.
- [x] Eliminar duplicación de títulos entre root e index (root aporta metadatos base; index los específicos).
- [ ] Validación externa con Sharing Debugger y Rich Results Test (requiere publicar el dominio).

**Aceptación:** validar con Sharing Debugger y Rich Results Test cuando el dominio esté desplegado. ✅ en local

### Fase 4 — Internacionalización (ES/EN/FR/DE) · ✅ Hecha (pendiente revisión nativa)

- [x] **Español como idioma por defecto** (SSR y primera visita).
- [x] Traducciones completas a inglés, francés y alemán en `src/content/{en,fr,de}.ts`.
- [x] Selector con banderas SVG propias (España, Reino Unido, Francia, Alemania) y código de idioma.
- [x] Persistencia en `localStorage`; `document.title`, meta description, `og:locale` y `<html lang>` siguen al idioma activo.
- [x] Mensaje de WhatsApp, `alt`, `aria-label` y etiquetas de controles traducidos por idioma.
- [x] Tests de paridad estructural de las 4 lenguas, sin cadenas vacías, con hechos oficiales y mismas fotos.
- [ ] **Revisión nativa de francés y alemán** (borradores generados).
- [ ] `hreflang` + canonical por idioma: requiere URL por locale (`/es`, `/en`, `/fr`, `/de`); hoy el idioma es estado en cliente.

**Aceptación:** selector visible, `lang` correcto, sin recarga. ✅

### Fase 5 — Limpieza de código muerto · ✅ Hecha

- [x] Borrar `src/components/ui/` (46 archivos), `src/hooks/use-mobile.tsx` y `components.json`.
- [x] Purgar dependencias: `@radix-ui/*`, `@hookform/resolvers`, `class-variance-authority`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-hook-form`, `react-resizable-panels`, `recharts`, `sonner`, `vaul`, `zod`.
- [x] Renombrar paquete `tanstack_start_ts` → `salinas-4x4-experience`.
- [x] Reescribir `README.md` y corregir `AGENTS.md`.
- [x] Podar `node_modules`: **121 paquetes** menos.
- [x] Lockfile único: `package-lock.json` generado tras la poda y `bun.lock` eliminado (Lovable lo regenerará si usa bun).

**Aceptación:** build y tests verdes tras la poda. ✅

### Fase 6 — Accesibilidad y móvil · ✅ Hecha

- [x] Menú móvil con `aria-expanded`, cierre con Escape y enlace de reserva.
- [x] Hero: de `role="tablist"` sin `tabpanel` a botones con `aria-pressed`.
- [x] `alt` descriptivos en el hero (nuevos campos `alt` en `en.ts`).
- [x] `:focus-visible` global y skip-link («Skip to content»).
- [x] Botón de pausa del carrusel (WCAG 2.2.2) + respeto a `prefers-reduced-motion`.
- [x] Tests de humo: marca, menú móvil, hero y controles.
- [ ] Revisión manual de contraste (`text-stone` sobre fondos claros) y Lighthouse.

**Aceptación:** navegación completa con teclado; pendiente auditoría Lighthouse real.

### Fase 7 — Legal, analítica y despliegue · 🟡 Pendiente · Dueño + Dev

- [ ] Privacidad, términos y política de cancelación enlazable.
- [ ] Analítica ligera con eventos `book_click` / `whatsapp_click` (consentimiento si aplica).
- [ ] Decidir hosting: Lovable vs Cloudflare Workers (Nitro ya apunta a Cloudflare).
- [x] Dominio `https://www.tourlagunadesalinas.com` y HTTPS configurados en `siteConfig.siteUrl`.
- [x] `sitemap.xml` y `robots.txt` definitivos.
- [ ] Verificar el dominio en Search Console / Bing Webmaster y enviar el sitemap.

**Aceptación:** URL pública con reserva funcionando y medición de clics.

---

## 5. Matriz de riesgos

| Riesgo                                  | Prob. | Impacto | Mitigación                                                |
| --------------------------------------- | ----- | ------- | --------------------------------------------------------- |
| Fotos 404 fuera de Lovable              | Baja  | Bajo    | Resuelto: fotos locales en `public/images/`               |
| Datos operativos del tour sin confirmar | Media | Medio   | Mantener «por confirmar»; no inventar precios ni horarios |
| Cambios de copy rompen tests            | Media | Medio   | Regla 2: copy + test en el mismo commit                   |
| Limpieza rompe build                    | Baja  | Medio   | Ya verificado con build y 27 tests                        |
| Pérdida de historial en Lovable         | Baja  | Alto    | Nunca force-push / rebase (regla 3)                       |

---

## 6. Definición de «terminado»

1. `npm run test`, `npm run build` y `npm run lint` en verde.
2. WhatsApp abre con mensaje pre-rellenado; email/teléfono visibles. (WhatsApp ✅, email/teléfono pendiente)
3. Fotos servidas desde el propio sitio. ✅
4. `og:image` absoluta y correcta al compartir en WhatsApp y redes. ✅
5. Interfaz en español por defecto, con EN/FR/DE, `lang` correcto, selector persistente y traducciones revisadas.
6. Sin componentes ni dependencias sin usar.
7. Lighthouse móvil ≥ 90 en rendimiento y ≥ 95 en accesibilidad.
8. Páginas legales y política de cancelación accesibles.

---

## 7. Bitácora de ejecución

| Fecha      | Fase | Acción                                                                      | Resultado |
| ---------- | ---- | --------------------------------------------------------------------------- | --------- |
| 2026-12-12 | 0    | Plan creado y `git init` + baseline `949d0fc`                               | ✅        |
| 2026-12-12 | 0    | Dependencias instaladas (526 paquetes)                                      | ✅        |
| 2026-12-12 | 0    | Baseline: 13 tests, build OK                                                | ✅        |
| 2026-12-12 | 3    | `og:image` generada con `scripts/generate-og.py`                            | ✅        |
| 2026-12-12 | 3    | OG/Twitter/canonical + JSON-LD en root e index                              | ✅        |
| 2026-12-12 | 5    | 46 componentes UI y 14 dependencias eliminadas; poda de 121 paquetes        | ✅        |
| 2026-12-12 | 5    | README y AGENTS.md actualizados al estado real                              | ✅        |
| 2026-12-12 | 6    | Menú móvil, skip-link, foco, pausa del carrusel, alts                       | ✅        |
| 2026-12-12 | 6    | 3 tests de humo nuevos (16 en total)                                        | ✅        |
| 2026-12-12 | 4    | `es.ts` completo registrado; selector visible en SSR                        | ✅        |
| 2026-12-12 | 4    | Detección de navegador + persistencia en `localStorage`                     | ✅        |
| 2026-12-12 | 4    | Mensaje de WhatsApp por idioma y `aria-label` traducidos                    | ✅        |
| 2026-12-12 | 4    | Test de paridad `en`/`es` + 4 tests nuevos (**20** en total)                | ✅        |
| 2026-12-12 | —    | Build bilingüe y SSR verificado (200, «English»/«Español» en el HTML)       | ✅        |
| 2026-12-12 | —    | Build final exit 0 y SSR verificado (200, JSON-LD válido)                   | ✅        |
| 2026-12-12 | 1    | WhatsApp `+51 967 747 733` activado; CTA y footer enlazados                 | ✅        |
| 2026-12-12 | 7    | Dominio `https://www.tourlagunadesalinas.com` en `siteUrl`                  | ✅        |
| 2026-12-12 | 3    | Canonical, `og:url`, `og:image` y JSON-LD absolutos verificados             | ✅        |
| 2026-12-12 | 3    | `sitemap.xml` y `robots.txt` con sitemap                                    | ✅        |
| 2026-12-12 | 1    | Test de reserva invertido + 3 tests nuevos (**23** en total)                | ✅        |
| 2026-12-12 | 2    | 10 fotos + logo recuperados de `legacy/` y servidos desde `public/images`   | ✅        |
| 2026-12-12 | 2    | `images.ts` local, logo local, `src/assets` eliminado y tests de existencia | ✅        |
| 2026-12-12 | 4    | Español como idioma por defecto + EN/FR/DE completos                        | ✅        |
| 2026-12-12 | 4    | Selector con banderas SVG y metadatos sincronizados por idioma              | ✅        |
| 2026-12-12 | 4    | Tests de paridad de 4 lenguas (**27** en total)                             | ✅        |

### Hallazgos del entorno

- `npm.ps1` está bloqueado por la política de ejecución de PowerShell: usar `npm.cmd`.
- El sandbox de DSH bloquea los subprocesos de Vite/Nitro (`spawn EPERM`): test y build deben correr con permisos ampliados o fuera del sandbox.
- `vite preview` **no funciona** con este template: Vite espera `dist/server/server.js` y Nitro genera `.output/`. Para inspeccionar el build en local:
  ```powershell
  $env:NITRO_PRESET = "node-server"
  npm.cmd run build
  node .output\server\index.mjs
  ```
  El build por defecto (Cloudflare) se publica con Nitro/Wrangler.
- `@lovable.dev/vite-tanstack-config` emite un aviso sobre `vite-tsconfig-paths`; es una dependencia _peer_ de la config, no se puede quitar.

---

## Anexo A — Comandos

```powershell
git init
npm.cmd install          # npm.ps1 está bloqueado por la política de ejecución
npm.cmd test             # vitest run
npm.cmd run build        # vite build (Cloudflare vía Nitro)
npm.cmd run lint         # eslint .
npm.cmd run dev          # vite dev
```

## Anexo B — Estructura relevante

```
src/content/en.ts        → todo el copy del sitio (inglés)
src/content/es.ts        → copy en español (idioma por defecto)
src/content/en.ts        → copy en inglés
src/content/fr.ts        → copy en francés
src/content/de.ts        → copy en alemán
src/content/site.ts      → WhatsApp, email, teléfono, redes, siteUrl
src/content/images.ts    → única fuente de verdad de las fotos
src/content/index.ts     → registro de idiomas
src/routes/index.tsx     → composición de la landing + JSON-LD
src/routes/__root.tsx    → metadatos, shell HTML, errores
src/test/content.test.ts → hechos oficiales blindados
public/sitemap.xml       → sitemap del dominio definitivo
scripts/generate-og.py   → genera public/og.jpg
```

## Anexo C — Decisiones pendientes del dueño

1. ~~Número de WhatsApp~~ → ✅ `+51 967 747 733` (mensaje de bienvenida editable en `site.ts`).
2. Email, teléfono y redes sociales.
3. Punto de recogida, días de operación y tamaño de grupo.
4. Precio del desayuno y de las aguas termales.
5. Tarifas en USD, niños y tour privado.
6. ~~Dominio definitivo~~ → ✅ `https://www.tourlagunadesalinas.com`; falta decidir hosting (Lovable vs Cloudflare) y verificar en Search Console.
7. ~~¿El español será idioma principal o secundario?~~ → ✅ Español es el idioma por defecto; validar el orden ES/EN/FR/DE.
8. Revisar las traducciones `fr.ts` y `de.ts` (y ajustar `es.ts`/`en.ts` si hace falta).
9. ~~Fotos originales en alta resolución~~ → ✅ recuperadas del repositorio antiguo; solo falta `4x4-stone-forest.jpg` (se sustituyó por `hero-salar.jpg`).
10. Páginas legales (privacidad/términos) y analítica con consentimiento.
