<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Architecture rules

- All user-facing copy lives in `src/content/<lang>.ts` (one file per language, registered in `src/content/index.ts`); components read it via `useI18n()` — never hardcode user-facing strings in components. Spanish is the default language, followed by English, French and German; the French/German translations are drafts pending native review. Key parity and official facts are enforced by `src/test/i18n.test.ts`.
- Contact/booking details (WhatsApp number, email, phone, socials, `siteUrl`) live only in `src/content/site.ts` with `""` placeholders until the owner confirms them; `bookingLink()` disables the WhatsApp button (honest "coming soon" state) while the number is empty. Never invent contact data.
- All photography lives in `public/images/` and is referenced only from `src/content/images.ts`. The originals were recovered from the legacy static site; never point image fields at the Lovable CDN (`/__l5e/...`), never add a placeholder back, and never hardcode photo URLs in components.
- The official tour facts (S/ 90 price, S/ 6 lagoon entrance, 5:30–5:45 a.m. departure, ~1:00 p.m. return, cancellation <24 h non-refundable, full payment upfront) are locked by `src/test/content.test.ts` — update copy and test together, and never delete those assertions.
- Run `npm test` and `npm run build` before pushing. Keep the branch in a working state: it is the branch Lovable syncs.
