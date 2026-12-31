<div align="center">

# 🕯️ ingcapadev.com

**My little corner of the internet.**

A minimalist, keyboard-first personal website where I share what I do, what I build, what I write, and what I'm up to right now.

Built with Astro and Tailwind CSS, inspired by warm paper, quiet terminals, and a little bit of pixel art.

[**Visit the site →**](https://ingcapadev.com) · [Español](https://ingcapadev.com/es/) · [Now](https://ingcapadev.com/now) · [Blog](https://blog.ingcapadev.com) · [Resume](https://cv.ingcapadev.com)

</div>

## 🥃 Preview

![Homepage in dark mode](docs/images/desktop-dark.webp)

<table>
  <tr>
    <th width="50%">Light mode</th>
    <th width="50%">Command palette</th>
  </tr>
  <tr>
    <td><img src="docs/images/desktop-light.webp" alt="Homepage in light mode" /></td>
    <td><img src="docs/images/command-palette.webp" alt="Command palette with keyboard shortcuts" /></td>
  </tr>
  <tr>
    <th>Mobile</th>
    <th>Mobile navigation</th>
  </tr>
  <tr>
    <td align="center"><img width="260" src="docs/images/mobile.webp" alt="Mobile homepage in dark mode" /></td>
    <td align="center"><img width="260" src="docs/images/mobile-navigation.webp" alt="Mobile navigation menu open" /></td>
  </tr>
</table>

## 🔥 Features

- ⌨️ **Keyboard-first** — Command palette, shortcuts and Vim-like navigation.
- 🕯️ **Warm themes** — Kindle-inspired dark mode and soft paper light mode.
- 🌎 **Bilingual** — English and Spanish.
- 👾 **Pixel art** — Handcrafted animations and small interactive details.
- 📊 **GitHub activity** — Contribution heatmap updated at build time.
- ✍️ **Latest writing** — Recent articles from my [personal blog](https://blog.ingcapadev.com).
- 📍 **Now page** — What I'm currently working on and exploring.
- 📱 **Responsive** — Desktop and mobile navigation.
- 🔍 **SEO-friendly** — Sitemap, Open Graph and structured data.
- ⚡ **Fully static** — Built with Astro, Tailwind CSS and TypeScript.

## 🚀 Run locally

You'll need [Bun](https://bun.sh/) and Node.js 22 or later.

```bash
git clone https://github.com/INGCapaDev/ingcapadev.com.git
cd ingcapadev.com
bun install
bun run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

| Command | Description |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Check types and build the site to `dist/` |
| `bun run preview` | Preview the production build locally |
| `bun run check` | Run Astro and TypeScript diagnostics |

## ☁️ Deployment

Cloudflare Pages runs `bun run build` and publishes `dist/`. A scheduled GitHub Actions workflow triggers a rebuild roughly every three days to refresh contributions and blog posts.

- `GITHUB_TOKEN` — Fetch contributions from GitHub's GraphQL API.
- `BLOG_RSS_URL` — Override the default blog feed (optional).
- `CF_PAGES_DEPLOY_HOOK_URL` — GitHub Actions secret for scheduled rebuilds.

## 📃 License

No open-source license has been selected yet. Feel free to browse the code for inspiration; please do not republish the personal content or branding as your own.
