# 🕯️ ingcapadev.com

Minimalist personal website for Alvaro Capaceta (`ingcapadev`), built as a quiet reading surface separate from my printable CV ([cv.ingcapadev.com](https://cv.ingcapadev.com)). Designed around warm Kindle dark and paper light palettes, keyboard-first navigation, and zero-runtime static output.

**Live site:** [ingcapadev.com](https://ingcapadev.com) · [ingcapadev.com/es](https://ingcapadev.com/es)

## 🖼️ Preview

![Desktop dark mode preview](docs/images/desktop-dark.webp)

<details>
<summary>Light mode preview</summary>

![Desktop light mode preview](docs/images/desktop-light.webp)

</details>

<details>
<summary>Mobile preview</summary>

<img src="docs/images/mobile.webp" alt="Mobile dark mode preview" width="390" />

</details>

## ✨ Features

- **Warm dual themes** — Kindle sepia charcoal dark mode (default) and warm paper light mode with a circular View Transitions reveal (`t`).
- **Keyboard-first & Vim motions** — `hotkeypad` command palette (`⌘K` / `:`), single-key shortcuts (`1`–`5`, `t`, `l`, `c`), Neovim-style statusline (`NORMAL` / `CMD` + scroll `%`), and `j` / `k` / `gg` / `G` motions.
- **Bilingual EN / ES** — English at `/` and Spanish at `/es/` with native Astro View Transitions (`<ClientRouter />`).
- **Build-time GitHub & Blog feeds** — Calm CSS Grid contribution heatmap (accessible without tooltips) and latest posts pulled from `blog.ingcapadev.com/rss.xml`.
- **Subtle pixel-art companion** — Hand-crafted `crispEdges` animated SVG sprite (flickering campfire in dark mode, steaming coffee mug in light mode).
- **100% static** — Astro 5, Tailwind CSS v4, self-hosted `Inter` + `Geist Mono`, and zero backend runtime.

## 🚀 Run locally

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

Deployed statically on **Cloudflare Pages** via native Git integration:

- **Build command:** `bun run build`
- **Build output directory:** `dist`
- **Optional environment variables:** see `.env.example` (`GITHUB_TOKEN` for live GraphQL GitHub contributions at build time; `BLOG_RSS_URL` to override the default RSS feed).
- **Scheduled refresh:** `.github/workflows/scheduled-rebuild.yml` triggers a Cloudflare Pages Deploy Hook (`CF_PAGES_DEPLOY_HOOK_URL` secret) every 3 days to keep the GitHub heatmap and recent blog posts up to date automatically.

## 📃 License

No open-source license has been selected yet. Feel free to browse the code for inspiration; please do not republish the personal content or branding as your own.
