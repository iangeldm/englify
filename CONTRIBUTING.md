# Contributing to Englify

Thanks for your interest in contributing to this project!

## Ways to contribute

- **Report a bug:** use the
  [Bug report](https://github.com/iangeldm/englify/issues/new/choose) template
  with the steps to reproduce it. Never include keys, passwords or personal data.
- **Suggest an improvement:** use the Feature request template and explain what
  problem it solves.
- **Report a vulnerability:** not in a public issue, follow [SECURITY.md](SECURITY.md).

## Contribute code

1. Fork the repository and clone your fork.
2. Create a branch: `git checkout -b feat/my-feature`.
3. Make your changes.
4. Run `pnpm check`, `pnpm eslint`, `pnpm prettier:check`, `pnpm build`.
5. Commit following the structure below.
6. Open a pull request against `main`.

The requirements and installation steps are in the
[README](README.md#getting-started).

## Commit structure

`type(scope): description`

| Type       | Use                             |
| ---------- | ------------------------------- |
| `feat`     | New feature                     |
| `fix`      | Bug fix                         |
| `docs`     | Documentation                   |
| `style`    | Formatting or visual changes    |
| `refactor` | Same behavior, different code   |
| `perf`     | Performance improvement         |
| `test`     | Tests                           |
| `chore`    | Dependencies, configuration, CI |
