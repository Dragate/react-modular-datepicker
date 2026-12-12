# Contributing

Thanks for helping improve react-modular-datepicker. Contributions to the library, documentation, examples, and issue discussions are welcome.

## Before you start

- Check the [issue tracker](https://github.com/Dragate/react-modular-datepicker/issues) for existing reports or proposals.
- For a substantial change, open an issue first to discuss the approach and scope.
- For a small fix, you can start with a pull request and explain the problem it addresses.

## Set up the project

The repository is a pnpm workspace.

```bash
pnpm install
```

The library is in `packages/react-modular-datepicker`. The documentation site in `packages/docs` is a Next.js app that also serves as the library's development playground.

## Develop and check your changes

From the repository root, start the library watch-build and documentation playground together:

```bash
pnpm dev
```

Run the relevant checks from the repository root:

```bash
pnpm test       # run the library test suite
pnpm build:rmd  # build the library
pnpm build:docs # build the library and documentation site
```

Library behavior changes should include tests where appropriate. Documentation changes should be checked in the docs playground when practical.

## Open a pull request

- Use a Conventional Commit title with one of four types: `feat`, `fix`, `docs`, or `chore`. For example: `feat(calendar): add keyboard navigation`, `fix: handle an empty date range`, or `docs: clarify setup`. Scope and breaking marker `!` are optional.
- When squash-merging, use the pull request title as the commit title. Individual commits do not need to follow this format.
- Open pull requests against the `main` branch.
- Use a focused branch and keep the change centered on one issue or improvement.
- Explain what changed and why; link the related issue when there is one.
- Mention the checks you ran and anything reviewers should pay attention to.
- Include screenshots for visible documentation or UI changes when they help reviewers.
- Keep the pull request respectful and follow the project's [Code of Conduct](CODE_OF_CONDUCT.md).

Maintainers may ask for changes or clarification before merging. Thanks for being patient and constructive during review.
