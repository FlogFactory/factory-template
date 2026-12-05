# AGENTS.md

<!-- Replace every <…> and delete what doesn't apply, keeping this file under ~60 lines.
     An example, filled in: FlogFactory/factory-sandbox/AGENTS.md.
     Keep the "How to work" and "Pull requests" sections as they are. -->

<One or two sentences: what this repo is and who uses it.>

## Layout
- `<dir>/`: <what lives there>
- `<dir>/`: <what lives there>
- Tests: `<where>`, using `<framework>`; <one line on how tests are organised>.

## Commands
<Runtime and version>. <Install step, or "There's nothing to install.">
- `<command>`: <what it does>. Run it before opening a PR.
- `<command>`: <what it does>.

These are the only commands. Don't add tools or dependencies unless the issue asks for them.

## Conventions
- <Language or framework rules an agent would get wrong without being told.>
- <Style: match the surrounding code; name the formatter if there is one.>
- Sessions run in a sandbox that can write only inside the worktree and `$TMPDIR`. Never write to `/tmp` (it fails with "Operation not permitted"); pipe output instead, or use `$TMPDIR`.
- When behaviour changes, update its docs and add or adjust a test in the same change.
- Keep changes to what the issue asks for; mention anything else you notice in the PR instead of changing it.

## Browsers
Playwright runs in a session against a headless Chromium the Factory host seeds and mounts read-only. A session never downloads a browser.
- Add `playwright-core` (or `playwright`) and pin a single version. The seed carries one `chromium_headless_shell` revision per Playwright version the project repos pin, read from `pnpm-lock.yaml` on the repo's configured branch: a new or bumped version only reaches the seed after it is merged. The nightly build installs it; if the issue needs it sooner, ask the owner to run `pnpm engine browser-seed` on the host.
- Check what this session got: `echo "browsers: ${PLAYWRIGHT_BROWSERS_PATH:-<unset>}" && ls "${PLAYWRIGHT_BROWSERS_PATH:-/nonexistent}"`. A `chromium_headless_shell-*` entry in that listing means you have a browser; unset or empty means none, so report that E2E could not run here and prove the change another way. Never run `playwright install` (downloads are disabled on purpose).
- Launch with `chromium.launch({ headless: true, args: ['--no-sandbox'] })`. Don't set `executablePath`: Playwright resolves the shell from `PLAYWRIGHT_BROWSERS_PATH`. Full Chromium, `headless: false`, video and tracing aren't available.
- Start any server the test needs on `127.0.0.1`, poll its port until it answers, and stop it in a `finally`.
- The `playwright-in-sandbox` skill has the details, limits and failure modes.

## How to work
<!-- Keep this section as is: it hooks the Factory's skills into plans. -->
- **Plans name the skill the build follows.**
  - A bug: `diagnosing-bugs`. The plan includes the reproduction command, its failing output, and the ranked hypotheses.
  - New or changed behaviour: `tdd`. The plan names the seams under test.
  - A new module or a changed interface: `codebase-design`, and only then.
- Write the pull request with `file-pr`.
- Use the terms in `GLOSSARY.md` if the repo has one. If your change adds a domain term, add it there in the same PR (`domain-modeling` has the format).
- Read the ADRs in `docs/adr/` that touch the area you're changing. If the change contradicts one, say so in the plan and the PR. If it makes a decision that's hard to reverse, surprising without context and the result of a real trade-off, add an ADR in the same PR (`domain-modeling` has the format and numbering).

## Agent skills
The `mattpocock-skills` Claude Code plugin is enabled for this repo in `.claude/settings.json`, so sessions install it on first use.

### Issue tracker
Issues live in this repo's GitHub Issues; use the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels
The five canonical triage roles use their default names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs
Single-context: one `GLOSSARY.md` at the root and ADRs in `docs/adr/`, both written lazily. See `docs/agents/domain.md`.

## Don't touch
- <Generated files, vendored code, migrations already applied, secrets, CI workflows…>

## Pull requests
- One issue per PR. Reference the issue (`Fixes #N`) in the description.
- `main` is protected: a PR needs an approving review from the owner, who merges.
- To show a screenshot in the description or a comment, commit the image and embed it:
  - Commit it and push it, on the PR branch if it belongs on `main`. A one-off verification screenshot doesn't belong there: commit it on top of the repo's `factory-assets` branch, which is never merged, under a folder named for the issue, and push that branch.
  - Embed it as `![alt](https://github.com/<owner>/<repo>/raw/<commit sha>/<path>)`, pinned to the commit SHA, not a branch name.
  - Don't use `raw.githubusercontent.com` URLs or `gh … --attach`: neither works with the session's App token in a private repo.
  - Images show only to viewers signed in to GitHub, in a browser; email notifications don't show them.
- End the description with a `## Harness notes` section: what in the Factory's harness got in your way in this session (a command the sandbox refused, a tool that failed, a skill or instruction you had to work around, a step you retried), one bullet each, or `None.` The factory's weekly harness review collects these.
