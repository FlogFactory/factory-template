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

## How to work
<!-- Keep this section as is: it hooks the Factory's skills into plans. -->
- **Plans name the skill the build follows.**
  - A bug: `diagnosing-bugs`. The plan includes the reproduction command, its failing output, and the ranked hypotheses.
  - New or changed behaviour: `tdd`. The plan names the seams under test.
  - A new module or a changed interface: `codebase-design`, and only then.
- Write the pull request with `file-pr`.
- Use the terms in `CONTEXT.md` if the repo has one. If your change adds a domain term, add it there in the same PR.

## Don't touch
- <Generated files, vendored code, migrations already applied, secrets, CI workflows…>

## Pull requests
- One issue per PR. Reference the issue (`Fixes #N`) in the description.
- `main` is protected: a PR needs one approving review before it can merge, and the owner merges.
