# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Artifacts

- **Small Engine Guide** (`artifacts/small-engine-guide`): Frontend-only Expo mobile app. Reference guide for basic small engine maintenance/repairs across all brands. 4 tabs: Repair, Diagnose, My Gear, Specs. No backend.
  - AsyncStorage keys: `@seg/equipment-v1` (gear & service log), `@seg/shopping-v1` (parts shopping list).
  - Parts shopping list: each topic exposes `PartItem[]` (name, optional detail, optional brand part-number options like NGK BPR6ES / Champion RJ19LM / Briggs 491588S). Users add individual parts or "Add all" from a topic; list lives at `/shopping-list` route, accessible via the bag icon in the home tab header.
  - Note: dev script sets `NODE_OPTIONS=--dns-result-order=ipv4first` so Metro binds IPv4 (workflow port detector requires it).

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
