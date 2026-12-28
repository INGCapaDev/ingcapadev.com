# 🕯️ ingcapadev.com

Minimalist personal website for Alvaro Capaceta (`ingcapadev`), built as a quiet reading surface separate from my printable resume ([cv.ingcapadev.com](https://cv.ingcapadev.com)). Warm Kindle dark and paper light palettes, keyboard-first navigation, subtle pixel-art craft, and 100% static output.

**Live:** [ingcapadev.com](https://ingcapadev.com) · [ingcapadev.com/es](https://ingcapadev.com/es) · [ingcapadev.com/now](https://ingcapadev.com/now)

## Preview

![Desktop dark mode preview](docs/images/desktop-dark.webp)

<details>
<summary>Light mode preview</summary>

![Desktop light mode preview](docs/images/desktop-light.webp)

</details>

<details>
<summary>Mobile preview</summary>

<img src="docs/images/mobile.webp" alt="Mobile dark mode preview" width="390" />

</details>

## Features

- **Warm dual themes** — Kindle sepia charcoal dark mode (default) and warm paper light mode with a 130ms GPU opacity crossfade (`t`).
- **Keyboard-first** — `hotkeypad` command palette (`⌘K` / `:`), single-key shortcuts (`1`–`5`, `n`, `t`, `l`, `c`), and Vim motions (`j` / `k` / `gg` / `G`).
- **Subtle pixel-art craft** — Animated campfire/coffee companion, walking cloaked traveler on desktop nav, native swipeable mobile drawer, bespoke project emblems, and an interactive looping 404 battle.
- **Bilingual EN / ES** — Full `/` and `/es/` routes (`/now`, `/projects/aura-series`) with native Astro View Transitions (`<ClientRouter />`).
- **Build-time feeds & SEO** — Calm GitHub contribution heatmap, blog RSS (`blog.ingcapadev.com/rss.xml`), OpenGraph `1200×630` card, `Person`/`ProfilePage` JSON-LD, and [`/llms.txt`](https://ingcapadev.com/llms.txt).
- **100% static** — Astro 5, Tailwind CSS v4, self-hosted `Inter` + `Geist Mono`, zero backend runtime.

## Run locally

Prerequisites: [Bun](https://bun.sh/) (or Node.js `>= 22`).

```bash
git clone https://github.com/INGCapaDev/ingcapadev.com.git
cd ingcapadev.com
bun install
bun run dev
```

Open `http://localhost:4321` in your browser.

| Command | Description |
| --- | --- |
| `bun run dev` | Start the local Astro dev server |
| `bun run build` | Type-check (`astro check`) and build static output to `dist/` |
| `bun run preview` | Preview the production static build locally |
| `bun run check` | Run Astro & TypeScript diagnostics |

## Deployment

Deployed statically on **Cloudflare Pages** via Git integration (`bun run build` → `dist/`):

- **Environment variables:** see `.env.example` (`GITHUB_TOKEN` for live GraphQL GitHub contributions at build time; `BLOG_RSS_URL` optional override).
- **Scheduled refresh:** `.github/workflows/scheduled-rebuild.yml` triggers a Cloudflare Pages Deploy Hook (`CF_PAGES_DEPLOY_HOOK_URL`) every 3 days to keep the GitHub heatmap and recent blog posts fresh.

## License

No open-source license has been selected yet. Feel free to browse the code for inspiration; please do not republish the personal content or branding as your own.
