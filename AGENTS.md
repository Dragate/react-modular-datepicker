# Agent instructions

## Project layout

- `packages/react-modular-datepicker` contains the datepicker library.
- `packages/docs` contains the Next.js documentation app, which also serves as the library's development playground.
- For work under `packages/docs`, follow its additional instructions in `packages/docs/AGENTS.md`.

## Development commands

Run commands from the repository root:

- `pnpm install` installs workspace dependencies.
- `pnpm dev` runs the library watch-build and documentation app together.
- `pnpm test` runs the library test suite.
- `pnpm build:rmd` builds the library.
- `pnpm build:docs` builds the library and documentation app.

Prefer these existing workspace scripts over adding tooling for the same tasks.

## Pull requests

- Target the `main` branch. Pull requests are squash-merged.
- Use a Conventional Commit pull request title with one of these types: `feat`, `fix`, `docs`, or `chore`. The scope and breaking marker `!` are optional; individual commit messages do not need to follow this format.
- Keep changes focused and follow the repository's [contribution guide](.github/CONTRIBUTING.md) and [Code of Conduct](.github/CODE_OF_CONDUCT.md).
