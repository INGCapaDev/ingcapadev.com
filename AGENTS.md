# ingcapadev.com

## Scope and content

- Keep the personal site distinct from the printable résumé (`cv.ingcapadev.com`) and the blog (`blog.ingcapadev.com`). Link to those sites rather than duplicating their content.
- Keep English unprefixed and Spanish under `/es/`. For page changes, check both routes, the language switcher, canonical URLs and alternate links.
- Update shared profile facts in `src/data/profile.ts` and interface copy in `src/i18n/ui.ts`. When identity, work or projects change, reconcile `public/llms.txt` and structured data in `src/layouts/BaseLayout.astro` with the approved facts.
- Keep public copy concise and personal. Preserve the site's lowercase voice without changing proper names or technical identifiers.

## Design and interaction

- Preserve the warm paper and charcoal palettes shared with the CV. Use the tokens in `src/styles/global.css` and the existing Inter and Geist Mono fonts.
- Keep the narrow reading layout, floating desktop index and mobile drawer. Use crisp pixel details as accents, not as the main visual language.
- Keep the activity grid free of tooltips; preserve accessible dates and counts.
- For shortcut changes, keep the command palette, help text and visible hints in sync in both languages. Test after client-side navigation and ensure typing in a field does not trigger page actions.
- Prefer the shared page components over separate implementations per locale. Keep single-use logic inline unless extraction clarifies a complex boundary.

## Build and verification

- Use Bun with `bun.lock` and base changes on `origin/main`. During iteration, use `bun run check` for diagnostics and `bun run dev` for affected interactions.
- Keep Cloudflare Pages output static. Fetch contributions and writing at build time; keep credentials out of browser code. If GitHub is unreachable, reuse the validated `/activity-snapshot.json` from the published site; never substitute synthetic activity. See `.env.example` for build variables. The deploy hook belongs in GitHub Actions secrets.
- For feed changes, verify actual content and failure states in the generated pages. A successful build alone does not prove either upstream returned data.
- Before a site PR, run `bun run build` once. Use `bun run preview` to verify affected pages against `dist/`, including both languages, both themes and desktop/mobile layouts for visual changes.
- For README screenshots, capture the deployed site after the relevant changes are live. Store optimized WebP files in `docs/images/`, not in the site's public assets.
