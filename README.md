# ZYNE (zyne.store)

This repository is the public source for **[zyne.store](https://zyne.store/)**, delivering fixed-price growth, visibility, brand authority, AI systems, and client conversion services.

Changing a service offering can affect the catalog, the generated landing page, and shared navigation. The [homepage project guide](projects/zyne-homepage/README.md) points to the source of each so you can make the change in the right place. This repository is for maintaining the site, not buying a service.

Built as a static site deployed via GitHub Pages with a custom domain (`CNAME`), the repository organizes service landing pages, brand and delivery assets, operational documentation, and supporting scripts in one place.

Visit the live site at **[https://zyne.store/](https://zyne.store/)**.

## Current status

The Vite website implementation, validation scripts, and GitHub Pages workflows are checked in. The root package declares a Playwright test command. This overview does not verify test results or the live deployment.

## Start here

- Read the [workspace rules](AGENTS.md) for repository boundaries and conventions.
- For site work, start with the [homepage project guide](projects/zyne-homepage/README.md) and its [package manifest](projects/zyne-homepage/package.json). The Vite project is the source of truth; change source or generators before editing generated pages.
- For client, operations, or agent-engineering work, go directly to the matching area below.

## Project structure

| Area | Where to look |
| --- | --- |
| Homepage implementation | [Page renderer](projects/zyne-homepage/src/render.js), [browser behavior](projects/zyne-homepage/src/main.js), and [stylesheets](projects/zyne-homepage/src/styles/). |
| Catalog and page content | [Product catalog](projects/zyne-homepage/src/data/products.js) and [page data](projects/zyne-homepage/src/data/) for category, product, property, delivery, and localization content. |
| Shared layout and generated output | [Header and footer](projects/zyne-homepage/scripts/global-header-footer.mjs); [build scripts](projects/zyne-homepage/scripts/) for prerendering, route generation, legal pages, SEO, and validators. See [crawler and SEO notes](projects/zyne-homepage/docs/crawler-seo-rendering.md). |
| Static files and branding | [Homepage public assets](projects/zyne-homepage/public/) feed the build; [root assets](assets/) hold shared stylesheets, media, and brand files. [Brand notes](docs/zyne-store/brand/) document positioning. |
| Checked-in service routes | [Service pages](services/), [visibility](grow-my-visibility/), [brand building](build-my-brand/), [client conversion](convert-more-clients/), [business improvement](improve-my-business/), and [AI services](use-ai/). |
| Other checked-in site routes | [Property pages](homedetail/), [delivery](delivery/), [intelligence](intelligence/), [privacy](privacy/), [terms](terms/), and [refund policy](refund-policy/). |
| Hosting, validation, and capture | [Pages deployment workflow](.github/workflows/zyne-homepage-pages.yml), [validation workflow](.github/workflows/zyne-homepage-validation.yml), [other workflows](.github/workflows/), and [local capture scripts](scripts/). [CNAME](CNAME), [404 page](404.html), [robots.txt](robots.txt), and [sitemap](sitemap.xml) cover domain, error handling, and crawler configuration. |
| Client and delivery material | [Client projects](CLIENT/), [reports](report/), and supporting [Messenger](Messenger/) and [WhatsApp](whatsapp/) material are separate from homepage source. |
| Operations and tools | [Work protocols](Protocols/), [DevOps guides](docs/devops/), [property management docs](docs/property-management/), and [tool documentation](docs/tools/). |
| Agent engineering | [Workspace skills](.agents/skills/), [context management](docs/agent-engineering/context-management/), [prompt engineering](docs/agent-engineering/prompt-engineering/), and [skills guidance](docs/agent-engineering/skills/). |
| Historical material | [Archive](archive/) and [temporary artifacts](Temp_artifact/) are reference material, not site source. |
