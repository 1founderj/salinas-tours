# Plan de implementación — Salinas 4x4 Experience

**Proyecto:** landing page del tour «Salinas 4x4 Experience by Lonko Hostal» (Arequipa, Perú)
**Fecha:** 2026-12-12
**Estado:** 🟡 En ejecución
**Alcance:** dejar el sitio lanzable, portable, indexable y mantenible sin inventar datos del negocio.

---

## 1. Resumen ejecutivo

El sitio está **terminado en diseño y contenido** (12 secciones, 10 fotos, tests que blindan los datos oficiales), pero no es lanzable por tres motivos:

1. **El canal de reserva está desactivado**: `whatsappNumber` está vacío y todos los CTA muestran «coming soon».
2. **Las fotos viven en el CDN de Lovable** (`/__l5e/assets-v1/...`), no en el repositorio. Fuera de Lovable dan 404.
3. **Falta SEO básico**: sin `og:image`, sin canonical, sin datos estructurados, sin sitemap.

Además el repo arrastra la plantilla completa de shadcn/ui (46 componentes sin usar) y ~20 dependencias muertas.

**Conclusión:** el código no necesita reescritura; necesita **datos del dueño + migración de assets + cierre de SEO + limpieza**. Estimación técnica: 1,5–2 días, más el tiempo del dueño para confirmar datos.

---

## 2. Principios de ejecución (no negociables)

1. **No inventar datos.** Ni teléfono, ni precios, ni horarios, ni punto de recogida. Lo desconocido se muestra como «to be confirmed» o se deja deshabilitado.
2. **Copy y test se mueven juntos.** Los hechos oficiales están fijados en `src/test/content.test.ts` (S/ 90, S/ 6, 5:30–5:45, ~13:00, cancelación <24 h, pago total). Cambiar copy exige cambiar el test en el mismo commit.
3. **No reescribir historial publicado.** El proyecto sincroniza con Lovable/GitHub: nada de `force push`, `rebase` ni `amend` sobre commits ya publicados.
4. **Verde antes de avanzar.** Cada fase termina con `test` + `build` + `lint` en verde.
5. **Un solo lugar por dato.** Copy en `src/content/<lang>.ts`, contacto en `src/content/site.ts`, fotos en `src/content/images.ts`.

---

## 3. Estado actual verificado (2026-12-12)

| Área | Estado | Evidencia |
|---|---|---|
| Framework | TanStack Start + React 19 + Tailwind 4 | `package.json`, `vite.config.ts` |
| Rutas | 1 sola (`/`) | `src/routes/index.tsx` |
| Secciones | 12 bloques completos | `src/components/site/*` |
| Copy | Inglés centralizado, tono correcto | `src/content/en.ts` |
| i18n | Andamiaje listo, **solo `en` registrado** | `src/content/index.ts` |
| Reserva | WhatsApp **deshabilitado** (número vacío) | `src/content/site.ts` |
| Contacto | Email, teléfono y redes vacíos | `src/content/site.ts` |
| Fotos | 10 punteros a CDN de Lovable, **0 archivos locales** | `src/assets/*.asset.json` |
| SEO | Sin `og:image`, canonical, JSON-LD ni sitemap | `src/routes/__root.tsx` |
| Tests | 2 archivos, 13 casos | `src/test/*` |
| Git | **No hay repositorio** | `.git` ausente |
| Dependencias | Instaladas: no; `node_modules` ausente | — |
| Código muerto | 46 componentes UI + `use-mobile` sin uso | auditoría de imports |

---

## 4. Backlog por fases

### Fase 0 — Puesta en marcha y baseline · 30–60 min · Dev

- [ ] `git init` + commit del snapshot original (punto de comparación).
- [ ] Instalar dependencias (`npm.cmd install`, `npm.ps1` bloqueado por ExecutionPolicy).
- [ ] Ejecutar `test`, `build` y `lint` y registrar el resultado real.
- [ ] Anotar cualquier fallo de versión (Vite 8 / Nitro 3 beta / Node 26) antes de tocar código.

**Aceptación:** los tres comandos en verde, o fallo reproducido y documentado.

### Fase 1 — Datos del negocio · 1 h Dev + datos del dueño · 🔴 BLOQUEANTE

- [ ] `whatsappNumber` en `src/content/site.ts` (formato internacional, solo dígitos).
- [ ] Invertir el test de «coming soon» → debe exigir `enabled: true` y URL `wa.me`.
- [ ] Email, teléfono, Instagram y Facebook.
- [ ] Completar: punto de recogida, días de operación, mínimo/máximo de grupo, precio del desayuno, precio de aguas termales, tarifas USD / niños / privado, hora exacta de cada parada.
- [ ] Reescribir los «to be confirmed» en `en.ts` y actualizar `content.test.ts`.

**Aceptación:** ningún CTA deshabilitado y ningún «to be confirmed» que el dueño ya haya confirmado.

### Fase 2 — Fotos locales · 1–2 h · Dev + originales del dueño · 🔴 RIESGO DE PRODUCCIÓN

- [ ] Descargar los 10 originales (o pedirlos) y guardarlos en `public/images/`.
- [ ] Exportar `.webp` + `.avif` en 800 / 1400 / 2000 px.
- [ ] Actualizar `src/content/images.ts` a rutas locales.
- [ ] Añadir `srcSet`, `sizes`, `width`/`height` y `loading` en los `<img>`.
- [ ] Cambiar el test de fotografía: de `/^\/__l5e\/assets-v1\//` a rutas locales.
- [ ] Migrar logo y favicon; borrar los `.asset.json`.

**Aceptación:** `dist` se ve completo sin peticiones a `__l5e`.

### Fase 3 — SEO y compartibilidad · 2–4 h · Dev

- [ ] `og:image` 1200×630 (real o generada) + `twitter:image` + `og:image:alt`.
- [ ] `canonical`, `og:url` y `og:site_name` cuando exista dominio (`siteUrl`).
- [ ] JSON-LD `TouristTrip` + `Offer` (PEN 90) + `FAQPage` + `TravelAgency`.
- [ ] `sitemap.xml` (estático hoy; dinámico si hay multi-idioma).
- [ ] `robots.txt` con línea `Sitemap:`.
- [ ] Revisar títulos/descripciones duplicados entre root e index.

**Aceptación:** URL válida en Sharing Debugger / Rich Results Test.

### Fase 4 — Español · 3–5 h · Dev + traducción del dueño

- [ ] Duplicar `en.ts` → `es.ts` y registrar en `content/index.ts`.
- [ ] `document.documentElement.lang` dinámico (hoy fijo en `en`).
- [ ] Persistencia en `localStorage` + detección de navegador; default `en`.
- [ ] Traducir mensaje pre-rellenado de WhatsApp y `aria-label`.
- [ ] `hreflang` + canonical por idioma.

**Aceptación:** selector visible, `lang` correcto, sin recarga.

### Fase 5 — Limpieza de código muerto · 1–2 h · Dev

- [ ] Borrar `src/components/ui/` (46 archivos), `src/hooks/use-mobile.tsx` y `components.json`.
- [ ] Purgar dependencias: `@radix-ui/*`, `@hookform/resolvers`, `class-variance-authority`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-hook-form`, `react-resizable-panels`, `recharts`, `sonner`, `vaul`, `zod`.
- [ ] Renombrar paquete `tanstack_start_ts` → `salinas-4x4-experience`.
- [ ] Reescribir `README.md` (sigue siendo el boilerplate de Lovable).
- [ ] Corregir `AGENTS.md`: la regla de fotografía con `placeholder.svg` ya es falsa.
- [ ] Actualizar lockfile en Lovable (`bun install`) tras cambiar `package.json`.

**Aceptación:** `npm ls` sin huérfanos, build igual de pequeño o menor, tests verdes.

### Fase 6 — Accesibilidad y móvil · 2–3 h · Dev

- [ ] Menú móvil (hoy los enlaces desaparecen en <768 px y solo queda el CTA).
- [ ] Hero: quitar `role="tablist"` sin `tabpanel`; usar botones con `aria-pressed`.
- [ ] `alt` descriptivo en el hero (hoy repite el titular).
- [ ] `:focus-visible` global, skip-link, `aria-current` en navegación.
- [ ] Revisar contraste de `text-saline/70` sobre `bg-altiplano`.
- [ ] Tests de humo: render de Header/Hero y estado del CTA.

**Aceptación:** navegación completa con teclado y Lighthouse a11y ≥ 95.

### Fase 7 — Legal, analítica y despliegue · 2–4 h + dominio · Dev + dueño

- [ ] Privacidad, términos y política de cancelación enlazable.
- [ ] Analítica ligera con eventos `book_click` / `whatsapp_click` (consentimiento si aplica).
- [ ] Decidir hosting: Lovable vs Cloudflare Workers (Nitro ya apunta a Cloudflare).
- [ ] Dominio, HTTPS, `siteUrl`, sitemap definitivo.
- [ ] Verificar `npm run preview` antes de publicar.

**Aceptación:** URL pública con reserva funcionando y medición de clics.

---

## 5. Matriz de riesgos

| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Fotos 404 fuera de Lovable | Alta | Alto | Fase 2 antes de cualquier despliegue externo |
| Dueño no entrega WhatsApp/datos | Media | Alto | Mantener estado honesto; no publicar como «reservable» |
| Cambios de copy rompen tests | Media | Medio | Regla 2: copy + test en el mismo commit |
| Limpieza rompe build | Baja | Medio | Borrar por lotes con test/build entre lotes |
| Pérdida de historial en Lovable | Baja | Alto | Nunca force-push / rebase (regla 3) |
| Migración de lockfile (bun ↔ npm) | Media | Bajo | Un solo gestor; refrescar en Lovable |

---

## 6. Definición de «terminado»

1. `npm run test`, `npm run build` y `npm run lint` en verde.
2. WhatsApp abre con mensaje pre-rellenado; email/teléfono visibles.
3. Fotos servidas desde el propio sitio.
4. `og:image` correcta al compartir en WhatsApp y redes.
5. Versión en español con `lang` correcto y selector persistente.
6. Sin componentes ni dependencias sin usar.
7. Lighthouse móvil ≥ 90 en rendimiento y ≥ 95 en accesibilidad.
8. Páginas legales y política de cancelación accesibles.

---

## 7. Bitácora de ejecución

| Fecha | Fase | Acción | Resultado |
|---|---|---|---|
| 2026-12-12 | 0 | Creación de este plan | ✅ |
| 2026-12-12 | 0 | `git init` + baseline | ⏳ |
| 2026-12-12 | 0 | Instalación de dependencias | ⏳ |
| 2026-12-12 | 0 | Baseline test/build/lint | ⏳ |
| 2026-12-12 | 3 | SEO: og:image, canonical, JSON-LD | ⏳ |
| 2026-12-12 | 5 | Limpieza de UI y dependencias | ⏳ |
| 2026-12-12 | 6 | Accesibilidad y menú móvil | ⏳ |

---

## Anexo A — Comandos

```powershell
git init
npm.cmd install          # npm.ps1 está bloqueado por la política de ejecución
npm.cmd test             # vitest run
npm.cmd run build        # vite build
npm.cmd run lint         # eslint .
npm.cmd run dev          # vite dev
```

## Anexo B — Estructura relevante

```
src/content/en.ts        → todo el copy del sitio
src/content/site.ts      → WhatsApp, email, teléfono, redes, siteUrl
src/content/images.ts    → única fuente de verdad de las fotos
src/content/index.ts     → registro de idiomas
src/routes/index.tsx     → composición de la landing
src/routes/__root.tsx    → metadatos, shell HTML, errores
src/test/content.test.ts → hechos oficiales blindados
```

## Anexo C — Decisiones pendientes del dueño

1. Número de WhatsApp y mensaje de bienvenida.
2. Email, teléfono y redes sociales.
3. Punto de recogida, días de operación y tamaño de grupo.
4. Precio del desayuno y de las aguas termales.
5. Tarifas en USD, niños y tour privado.
6. Dominio definitivo y hosting.
7. ¿El español será idioma principal o secundario?
