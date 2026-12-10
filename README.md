# <Product name>

<One paragraph: what this project is, who uses it, and what it does.>

Issues are written here; an automated agent plans each one and opens a pull request for a person to review and merge.

## What's in the repository

- `.github/ISSUE_TEMPLATE/task.yml`: the issue form every change starts from.
- `.github/workflows/ci.yml`: CI for a pnpm project. Every pull request and push to `main` runs `pnpm check`, `pnpm test`, `pnpm test:e2e:install` and `pnpm test:e2e`, and keeps the Playwright report when a run fails. It calls the repository's own scripts, so it needs a `package.json` with them and the checks have to pass; change the workflow or the scripts to suit the repository.
- `.github/CODEOWNERS`: sends every change to the owner for review.
- `index.html`, `src/`, `e2e/`, `public/`: a Vite app to replace. `index.html` loads `src/main.ts`, which mounts a heading and imports `src/style.css`; `src/greet.ts` carries a unit test in `src/greet.test.ts` and `e2e/home.spec.ts` is the Playwright spec. `public/` holds files served from the root.
- `AGENTS.md`: how an agent works in this repository. Fill in the layout, commands and conventions.
- `.claude/settings.json`: turns on the [mattpocock/skills](https://github.com/mattpocock/skills) plugin for Claude Code sessions in this repository.
- `docs/agents/`: how those skills use this repository: the issue tracker (`issue-tracker.md`), the triage labels (`triage-labels.md`) and the domain docs (`domain.md`).
- `docs/adr/`: architecture decision records, one file per decision. It starts empty. `GLOSSARY.md`, the project's domain terms, is created the first time a skill needs a term.

Replace this text with what the project is and how to run it.
