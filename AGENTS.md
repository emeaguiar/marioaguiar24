# AGENTS.md

Guidance for coding agents working in this repository.

## Project Overview

Bilingual personal portfolio and blog built with **Next.js 15 (Pages Router)**, TypeScript, Tailwind CSS, and `pnpm`.

- **i18n**: Powered by `next-translate` (`i18n.js`). Spanish (`es`) is default; English (`en`) uses `/en/...`. UI strings live in `/locales/{en,es}/`, blog posts in `/lib/_posts/{es,en}/`, and locale flows through `getStaticProps`.
- **Design System**: Read [`docs/design-system.md`](docs/design-system.md) before creating or styling UI components, pages, colors, typography, borders, hover states, dark mode, or navigation/menu components.

## Git, Commits & Versioning

- **Branch discipline**: Create a new branch (`git checkout -b <branch-name>`) before editing files. Direct commits to `main` are blocked by `.husky/pre-commit`; all changes land via approved GitHub PRs.
- **Git guardrails**: Leave `git push`, `git reset --hard`, `git clean -f`, `git branch -D`, `git checkout .`, `git restore .`, and `git commit --no-verify` / `-n` to the user (blocked by `scripts/block-dangerous-git.mjs`).
- **Conventional Commits** (enforced by `.husky/commit-msg`): Use `<type>[optional (scope)][optional !]: <description>`.
  - Allowed types: `feat`, `fix`, `perf`, `post`, `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore`, `revert`.
  - Use `post:` (e.g. `post(es): add wordpress icons article`) for MDX blog post content; use `feat(blog):` or `fix(blog):` for blog code or UI changes.
- **Semantic Versioning**: Bump `package.json` `version` per PR for `fix:` / `perf:` (patch), `feat:` (minor), and `!:` / `BREAKING CHANGE` (major). Leave `version` unchanged for `post:`, `docs:`, `chore:`, `refactor:`, `style:`, `test:`, `build:`, and `ci:`. Leave git tags manual.

## Code Conventions

- **Import order**: Group imports in three sections separated by blank lines and JSDoc headers — **External dependencies** (`node_modules`), **Next dependencies** (`next/*`), and **Internal dependencies** (`@/` alias or relative paths):

```ts
/**
 * External dependencies
 */
import { useState } from 'react';
import clsx from 'clsx';

/**
 * Next dependencies
 */
import Head from 'next/head';

/**
 * Internal dependencies
 */
import { getPosts } from '@/lib/posts';
```

- **Conditional classes**: Compose conditional `className` values with `clsx` instead of template-literal ternaries.
- **Semantic elements**: Use wrappers from `/components/elements/` (`A`, `P`, `H1`–`H4`, `Pre`, etc.) in page content instead of raw HTML elements.
- **Formatting**: `.prettierrc.json` (with `prettier-plugin-tailwindcss`) is the source of truth; let Prettier sort Tailwind classes.

## Verification

- Run `pnpm lint` and `pnpm format` (or `pnpm format:fix`) before finishing.
- Run `pnpm test` — or `pnpm test tests/<file>.spec.ts` for a single Playwright spec — after UI or route changes.

## Architecture & Gotchas

- **Blog MDX build pipeline**: Posts in `/lib/_posts/{es,en}/` use YAML frontmatter (`title`, `publishedOn`, `description`, `readingTime`, `published`, and optional `image` for RSS enclosures). Setting `published: false` hides a post. `scripts/build-posts.mjs` + `lib/mdx.mjs` pre-compile published posts into `.compiled-posts/` via `pnpm build:posts` (also part of `pnpm build`). `lib/posts.ts` reads frontmatter and compiled JSON and throws if `.compiled-posts/` has not been built yet.
- **Frontmatter hook**: Pre-commit runs `lib/hooks/frontmatter.mjs` on staged blog MDX files to refresh `updatedOn` when `published: true`.
- **Key routes & services**:
  - `/pages/blog/[slug].tsx` — blog post page
  - `/pages/api/contact.ts` — Mailgun contact form (`MAILGUN_*` env vars)
  - `/pages/api/og.tsx` — dynamic OG image generator
  - `/pages/sitemap.xml.ts` — XML sitemap
  - `/pages/rss.xml.ts` — locale-aware RSS feeds (`/rss.xml` for `es`, `/en/rss.xml` for `en`) via `lib/rss.ts`
  - External config: Cloudinary (`next.config.js`), Disqus (`NEXT_PUBLIC_DISQUS_*`), Google Analytics (`NEXT_PUBLIC_ANALYTICS_ID`), and legacy WordPress redirects (`redirects.js`).

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues (`emeaguiar/marioaguiar24`) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` and `docs/adr/` at the repo root). See `docs/agents/domain.md`.
