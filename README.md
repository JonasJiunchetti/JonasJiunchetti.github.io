# jonasjiunchetti.github.io

The personal page of Jonas Jiunchetti: a static page built with React, TypeScript, Vite and Tailwind CSS.

## Run it

You need only Docker, git and bash. Node and npm run inside the container.

```bash
bin/dev up      # http://localhost:5173, updates as you edit
bin/dev down
```

## Check it

```bash
bin/dev lint
bin/dev typecheck
bin/dev test    # unit and component tests
bin/dev e2e     # browser tests on the built page, on desktop and mobile sizes
bin/dev build   # static files in dist/
```

Run `bin/dev help` to see every command.

## Publishing

Every merge to `main` that passes CI is published to GitHub Pages, once the repository variable
`PAGES_ENABLED` is `true`.

## Documents

- [docs/foundations.md](docs/foundations.md): technical decisions and conventions
- [specs/product.md](specs/product.md): what the page must do and why
- [specs/roadmap.md](specs/roadmap.md): features and their status
