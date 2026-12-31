---
name: vercel-deploy
description: Deploy or update the Talk Deck project on Vercel. Use when the user asks to publish this app, deploy a change, or check its Vercel deployment.
---

# Deploy Talk Deck to Vercel

Use this skill when the user asks to deploy or update this project on Vercel. A skill is not a background watcher: do not deploy just because files changed. Deploy only in response to a deployment request.

## Before deploying

1. Check `git status --short` and inspect the relevant diff. Preserve unrelated user changes; never stage or commit them as part of deployment.
2. Confirm the Vercel CLI is available with `npx vercel --version`, authentication with `npx vercel whoami`, and project linkage via `.vercel/project.json`. If the project is not linked, ask before running `npx vercel link` or choosing/changing any project settings.
3. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Resolve failures caused by this change before deploying; report unrelated existing failures rather than silently ignoring them.
4. Never print, commit, or copy secrets from `.env*`, `.vercel`, or deployment output. Do not invent environment variable values. Ask the user to configure required variables in Vercel's project settings when they are missing.

## Deploy

- For a preview deployment, run `npx vercel`.
- For a production deployment, run `npx vercel --prod` only when the user explicitly asks for production or has clearly authorized it.
- If the user asks for an automatic preview or production deployment without specifying the target, clarify before deploying.
- Report the command result and deployment URL/status only when the CLI provides them; do not claim success if deployment failed or is still pending.

## Project-specific notes

- This is a Next.js app. Vercel detects the framework; do not add a `vercel.json` unless a concrete project requirement calls for it.
- `next.config.ts` sets `NEXT_PUBLIC_OFFLINE_ONLY` to `true` when Vercel sets `VERCEL=1`, so the hosted app is configured for offline-only mode.
- Prisma uses `DATABASE_URL`. Do not reuse `.env.example`'s placeholder as a real value. Confirm that the Vercel environment variable is configured before deploying or relying on database-backed API routes.
- Custom offline cards are stored in the user's browser local storage; they are not included in deployments or shared between browsers.

## Continuous deployment

This skill only guides a deployment when invoked for a user request; it does not monitor file changes or deploy on its own. If the user wants every push to update Vercel, explain that Vercel Git integration must be configured for the repository and deployment branch, and verify that configuration before saying automatic deployment is active. Do not configure production auto-deployments without the user's explicit approval.
