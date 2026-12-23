---
status: approved
mode: greenfield
last_updated: 2026-12-22
---

# Foundations: JonasJiunchetti.github.io

> The project's engineering principles.
> - **Core** (Part A + Part C) is decided **before the PRD**: language, framework, repo tree, Docker, network and conventions. It does not depend on the product.
> - **Capabilities** (Part B) are decided **after the PRD, one milestone at a time**, with `/plan-foundations --capabilities <milestone>`.
>
> `/plan-prd`, `/plan-dev` and `/implement` read this file and must not contradict it. Only `/plan-foundations` writes it.
>
> Status tags used below:
> - **[LOCKED]**: decided or approved by the owner. Immutable. Changing it requires the owner to say so explicitly.
> - **[PROPOSED]**: suggested by Claude, not yet approved.
> - **[OPEN]**: unresolved. Commands must ask, never assume.

## 0. Locked decisions (summary)

| # | Decision | Value | Part |
|---|----------|-------|------|
| 1 | System type | Static, interactive personal page; no backend or database | A |
| 2 | Stack | React + TypeScript + Vite | A |
| 3 | Styling | Tailwind CSS 4 | A |
| 4 | Repo layout | Single app at the repo root | A |
| 5 | Local development | Docker only, through `bin/dev`; nothing installed on the host | A |
| 6 | Hosting | GitHub Pages at `https://jonasjiunchetti.github.io` | A |
| 7 | Repo visibility | Private while building, public at launch | A |
| 8 | Release | GitHub Actions publishes every merge to `main` after CI passes | A |
| 9 | Quality gate | Lint, format, types, Vitest, Playwright (mobile and desktop) and automated accessibility checks | C |
| 10 | Versions | Node 26 LTS, TypeScript 6.0, React 19.3, Vite 8 | A |
| 11 | Commits | Conventional Commits, squash pull requests into `main` | C |
| 12 | Other apps | Linked from the page, hosted separately on the Oracle server | A |

---

# PART A: Core (mandatory, decided before the PRD)

## 1. Overview and system shape

- **Project:** JonasJiunchetti.github.io, a personal page that must be interactive and visually polished. [LOCKED]
- **Context:** personal. [LOCKED]
- **System type:** client-rendered React app, built to static files. [LOCKED]
- **Clients that talk to the system:** browsers only. [LOCKED]
- **Environments:** local and production. No staging. [LOCKED]
- **Target deploy:** GitHub Pages. [LOCKED]
- **Related systems:** ai-sql-bi-builder now and another project later. The page only links to them; they share no code, deploy or data. [LOCKED]

## 2. Language and runtime

| Item | Value | Status |
|------|-------|--------|
| Language | TypeScript, `strict` | [LOCKED] |
| Language version | **6.0.x**. TypeScript 7 is out, but typescript-eslint 8.77 supports only versions below 6.1 | [LOCKED] |
| Required extensions / system libs | None | [LOCKED] |
| Package manager(s) | npm (bundled with Node), `package-lock.json` committed | [LOCKED] |
| Runtime for frontend build | Node.js 26 LTS (`node:26-slim`), development and build only | [LOCKED] |

Rule: **no host toolchain.** Node, npm, linters, test runners and browsers run in containers, through `bin/dev`. [LOCKED]

## 3. Framework

| Item | Value | Status |
|------|-------|--------|
| Framework | React, built with Vite | [LOCKED] |
| Version | React 19.3.x; Vite 8.x with `@vitejs/plugin-react` 6.x | [LOCKED] |
| Starter kit / skeleton | Vite `react-ts` template, demo content removed | [LOCKED] |
| Architecture style | Feature folders: `features/` may import from `shared/` and `content/`, never from another feature | [LOCKED] |
| Frontend approach | Client-rendered React, static build | [LOCKED] |
| Styling | Tailwind CSS 4 through `@tailwindcss/vite`; design tokens as CSS variables in one theme file | [LOCKED] |

## 4. Repository structure

**Layout type:** single app at the repo root. [LOCKED]

```text
JonasJiunchetti.github.io/
├── src/
│   ├── main.tsx
│   ├── app/                      # shell, providers, global styles and theme
│   ├── features/                 # one folder per section
│   ├── content/                  # typed texts and project data
│   ├── shared/                   # ui primitives, hooks, utils
│   └── test/                     # shared Vitest setup
├── public/                       # files served as they are (favicon, images)
├── e2e/                          # Playwright tests, one *.spec.ts per journey
├── infra/docker/web/Dockerfile
├── .github/workflows/            # ci.yml, deploy.yml
├── bin/dev                       # single entry point (§6.3)
├── compose.yaml
├── docs/                         # foundations, architecture
├── specs/                        # product and feature specs
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.ts
├── vite.config.ts
├── eslint.config.js
├── tsconfig*.json
├── .editorconfig
├── .gitignore
├── CLAUDE.md
└── README.md
```

**Rules**
- Application code: `src/` only. [LOCKED]
- Infra files: `infra/docker/`; `compose.yaml` and `bin/dev` at the root. [LOCKED]
- Docs: `docs/` for foundations and architecture; `specs/` for product and feature specs. [LOCKED]
- Tests: unit and component tests next to the code as `*.test.ts(x)`; end-to-end tests in `e2e/`, sharing the root `package.json`. [LOCKED]
- Naming: folders `kebab-case`, components `PascalCase.tsx`, hooks `useX.ts`. [LOCKED]
- Never committed: `.env`, `node_modules/`, `dist/`, Playwright reports, coverage, credentials. [LOCKED]
- The repo becomes public with its full history, so nothing private is ever committed, including in docs and specs. [LOCKED]

## 5. Dockerfile

### 5.1 Skeleton

| Item | Value | Status |
|------|-------|--------|
| Number of Dockerfiles / location | One: `infra/docker/web/Dockerfile` | [LOCKED] |
| Base image (with tag) | `node:26-slim` | [LOCKED] |
| Multi-stage? Stages | Single-stage | [LOCKED] |
| Targets | Dev only. Production is static files, so there is no production image | [LOCKED] |
| System packages / extensions installed | `git`, `curl` (healthcheck) | [LOCKED] |
| Dependency install strategy | `npm ci` into a named volume at `node_modules`, when it is empty or the lockfile changed | [LOCKED] |
| Process manager / entrypoint | Vite dev server on `0.0.0.0:5173` inside the container | [LOCKED] |
| Healthcheck | `curl -fsS http://localhost:5173/` | [LOCKED] |

### 5.2 Rules

- Run as a non-root user built from `HOST_UID` / `HOST_GID`, so files in bind mounts belong to the host user. [LOCKED]
- Pin the Node major and the exact Playwright image version. Use official images. [LOCKED]
- Keep npm and tool caches outside the repository. [LOCKED]
- Set `git safe.directory` to the workspace path only, when needed. [LOCKED]
- Never bake secrets into images. [LOCKED]
- A capability that needs extra packages records them in its Part B "Impacts: Dockerfile" row. [LOCKED]

## 6. docker-compose

**Files:** `compose.yaml` only; there is no production stack. [LOCKED]

### 6.1 Skeleton (only what F000 needs to boot)

| Service | Image / build | Purpose | Ports (host:container) | Depends on | Volumes | Status |
|---------|---------------|---------|------------------------|------------|---------|--------|
| web | build `infra/docker/web` | Vite dev server with HMR; also runs lint, tests and build | `127.0.0.1:5173:5173` | none | repo bind mount; `node_modules` volume; npm cache volume | [LOCKED] |
| preview | same image as `web` | Serves the built `dist/` with `vite preview` for e2e. Profile `e2e` only | none | none | same as `web` | [LOCKED] |
| e2e | official Playwright image, same version as `@playwright/test` | Runs browser tests against `preview`. Profile `e2e` only | none | preview (healthy) | repo bind mount; `node_modules` volume | [LOCKED] |

### 6.2 Rules for adding a service

- Service naming: short lowercase role name, no project prefix. [LOCKED]
- Networks: the default compose network. [LOCKED]
- Development ports are published on `127.0.0.1` only, never `0.0.0.0`. [LOCKED]
- Every service that others depend on has a healthcheck; `depends_on` uses `condition: service_healthy`. [LOCKED]
- Persistent data uses named volumes; source code uses bind mounts. [LOCKED]
- Env vars: none are needed for F000. See §9 before adding one. [LOCKED]
- All services are for development and CI. None can be required in production. [LOCKED]

### 6.3 Single entry point

- Wrapper: `bin/dev` (bash). [LOCKED]
- Interface: `bin/dev up | down | logs | sh | build | test | e2e | lint | fmt | typecheck | npm <args>`. `build` creates `dist/`. [LOCKED]
- `down` never removes volumes. Destructive actions need their own subcommand with confirmation. [LOCKED]
- CI calls the same `bin/dev` commands. [LOCKED]

## 7. Network architecture

### 7.1 Skeleton

- **Compose networks:** default. [LOCKED]
- **Entry point:** Vite locally; GitHub Pages in production. No own proxy. [LOCKED]
- **Public routes:** `/`, with Vite `base: '/'`. [LOCKED]
- **Ports exposed to host:** `127.0.0.1:5173`. It does not clash with ai-sql-bi-builder, which uses 8080, 8081 and 5432. [LOCKED]
- **TLS / domains:** `http://localhost:5173` locally; `https://jonasjiunchetti.github.io` in production, with HTTPS from GitHub. [LOCKED]
- **CORS / cookie / session rules:** none; the page has no API or session. [LOCKED]

```text
local:       browser ──▶ 127.0.0.1:5173 (Vite in Docker)
production:  browser ──▶ GitHub Pages (static dist/)
                 └─ links ──▶ ai-sql-bi-builder, future project (Oracle server)
```

### 7.2 Rules for adding a route or port

- Every public address must open directly and survive a refresh on GitHub Pages, which has no SPA fallback. The approach is decided if the product needs more than one page. [LOCKED]
- GitHub Pages does not allow custom response headers, so no feature may depend on them. [LOCKED]
- Any call to an external service is a capability and is recorded in Part B, "Impacts: network". [LOCKED]

### 7.3 Release

- `ci.yml` runs the §10 checks on every pull request and on `main`. [LOCKED]
- `deploy.yml` publishes the commit that passed CI on `main`, using GitHub's official Pages actions and the `github-pages` environment. Only that job gets `pages: write` and `id-token: write`. [LOCKED]
- Until launch, publishing is off behind the repo variable `PAGES_ENABLED`, because GitHub Free does not publish from a private repo. [LOCKED]
- Launch: check the full history for secrets and private data, make the repo public, enable Pages with GitHub Actions as the source, set `PAGES_ENABLED=true`. Changing the visibility is done only with the owner's explicit go-ahead. [LOCKED]
- Rollback: revert the commit on `main`. [LOCKED]

## 8. Core dependencies

| Dependency | Version | Role | Status |
|------------|---------|------|--------|
| React / react-dom | 19.3.x | UI | [LOCKED] |
| Vite + @vitejs/plugin-react | 8.x / 6.x | Dev server and build | [LOCKED] |
| TypeScript | 6.0.x | Typing | [LOCKED] |
| Tailwind CSS + @tailwindcss/vite | 4.3.x | Styling | [LOCKED] |

Animation, 3D, routing, UI kit, icons, forms, analytics and i18n are capabilities (Part B), decided after the PRD.

---

# PART B: Capabilities (decided per milestone, after the PRD)

Filled by `/plan-foundations --capabilities <milestone>`. **An empty Part B when the core is approved is normal.**

Each capability is one block and follows the rules in §5.2, §6.2 and §7.2. If the owner named a library, it is **[LOCKED]**. If not, Claude proposes a default plus alternatives.

---

# PART C: Cross-cutting (core, decided before the PRD)

## 9. Configuration and secrets

- Env files: none for F000. If one is needed, `.env` is ignored and `.env.example` is committed. [LOCKED]
- Everything in the build is public, including every `VITE_*` variable. No secret may be used by the page. [LOCKED]
- CI and deploy use only the built-in `GITHUB_TOKEN`, with the fewest permissions each job needs. [LOCKED]

## 10. Conventions

- Code style: ESLint 10 (typescript-eslint, react-hooks, react-refresh) and Prettier 3. [LOCKED]
- Static analysis: `tsc` in strict mode. [LOCKED]
- Unit and component tests: Vitest 5 with Testing Library and jsdom. [LOCKED]
- End-to-end: Playwright on the built site, at one mobile and one desktop size. [LOCKED]
- Accessibility: axe checks inside the Playwright tests; a violation fails CI. The page respects `prefers-reduced-motion`. [LOCKED]
- Commits and branches: Conventional Commits; work on `feat/…`, `fix/…` or `docs/…` branches, merged to `main` by squash pull request. [LOCKED]
- CI: GitHub Actions; third-party actions pinned to a commit SHA. [LOCKED]
- Language: code, commits, docs and specs in English. The language of the page is a product decision. [LOCKED]

## 11. Non-goals

- Own backend or database. Anything that needs a server belongs to another project. [LOCKED]

## 12. Open questions

None block F000 or the PRD.

## 13. Change log

| Date | Change | Reason |
|------|--------|--------|
| 2026-12-22 | Core drafted | New project, before the PRD |
| 2026-12-22 | Core approved; all proposed items locked | Owner approval |

## 14. Scaffold acceptance (F000)

F000 has no separate spec. Its spec is Part A plus this checklist. `/implement F000` is done only when every line has evidence.

- [ ] The stack builds and starts on a machine with only Docker, git and bash. No Node or npm is needed on the host.
- [ ] The repo tree matches §4 (folders with nothing to hold yet may be absent).
- [ ] The Dockerfile and its non-root user match §5; files created in the container belong to the host user.
- [ ] Compose services match §6.1, the port is bound to `127.0.0.1`, and healthchecks pass.
- [ ] `http://localhost:5173` shows a minimal placeholder page styled with Tailwind, and an edit appears without a manual refresh.
- [ ] Every `bin/dev` command in §6.3 works.
- [ ] `bin/dev lint`, `typecheck` and `test` pass, with at least one component test.
- [ ] `bin/dev e2e` passes against the built site at both sizes, including an axe check.
- [ ] `bin/dev build` creates a `dist/` that works when served as plain static files at `/`.
- [ ] CI passes on GitHub for a pull request.
- [ ] `deploy.yml` exists and is skipped while `PAGES_ENABLED` is not `true`. The first real publish is checked at launch.
- [ ] `.gitignore` covers §4's "never committed" list, and no secret is in the repo.

---

## How commands must use this file

1. Read section 0, Part A and Part C before doing anything else. Read Part B blocks only when relevant to the current work.
2. Treat **[LOCKED]** items and section 0 as immutable.
3. For any **[OPEN]** or empty field that the current task depends on, ask the owner before proceeding. Never invent a value.
4. A feature that needs a capability missing from Part B: stop and run `/plan-foundations --capabilities <milestone|brief>`. Ordinary libraries inside the established stack do not need a block.
5. A change to a core principle (Part A or C): run `/plan-foundations <change>`. Get approval, then record it in section 13.
6. `/implement` follows sections 4 to 7 exactly, and section 14 for F000.
