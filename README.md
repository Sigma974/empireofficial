# EMPIRE Official Website

Site public officiel pour **EMPIRE**, un browser MMO mafia persistant.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Pages publiques statiques et indexables
- Metadata, OpenGraph, Twitter cards, robots et sitemap
- JSON-LD `VideoGame` / `SoftwareApplication`

## Commandes

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
```

## URL locale

```text
http://127.0.0.1:3000
```

## Déploiement

Le site est prêt pour Vercel. Définir `NEXT_PUBLIC_SITE_URL` avec le domaine final pour produire les canonical, OpenGraph et sitemap corrects.
