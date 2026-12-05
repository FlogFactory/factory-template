# <Product name>

<One paragraph: what this project is, who uses it, and what it does.>

Issues are written here; an automated agent plans each one and opens a pull request for a person to review and merge.

## What's in the repository

- `.github/ISSUE_TEMPLATE/task.yml`: the issue form every change starts from.
- `.github/workflows/ci.yml`: CI for a pnpm project. Every pull request and push to `main` runs `pnpm check`, `pnpm test`, `pnpm test:e2e:install` and `pnpm test:e2e`, and keeps the Playwright report when a run fails. It calls the repository's own scripts, so it needs a `package.json` with them and the checks have to pass; change the workflow or the scripts to suit the repository.
- `.github/CODEOWNERS`: sends every change to the owner for review.
- `AGENTS.md`: how an agent works in this repository. Fill in the layout, commands and conventions.
- `.claude/settings.json`: enables the [mattpocock/skills](https://github.com/mattpocock/skills) plugin (`mattpocock-skills`), so every Claude Code session in the repository gets it.
- `docs/agents/`: what those skills need to know about this repository: the issue tracker, the triage labels and where the domain docs live. Edit them directly.
- `docs/adr/`: architecture decision records, numbered `0001-slug.md`, `0002-slug.md` and so on. A root `GLOSSARY.md` holds the project's domain terms; agents create both when they first need them.

Replace this text with what the project is and how to run it.
