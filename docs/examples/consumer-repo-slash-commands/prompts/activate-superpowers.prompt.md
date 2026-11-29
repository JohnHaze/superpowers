---
name: activate-superpowers
description: Opt in to the Superpowers skill workflows for this session
---


Superpowers skills are **activated** for this session. From now on, follow the
`using-superpowers` skill: before any response or action, check whether a
skill applies and invoke it if so.

As a guide (see each skill for its full workflow):

- **Building or creating something new** -> `brainstorming` first
- **Fixing a bug / unexpected behavior** -> `systematic-debugging` first
- **Implementing a feature or bugfix** -> `test-driven-development`
- **Multi-step work with a spec/requirements** -> `writing-plans` first, then `executing-plans` / `subagent-driven-development`
- **Isolating feature work from the current workspace** -> `using-git-worktrees`
- **Receiving code review feedback** -> `receiving-code-review`
- **About to request a review / finish a branch** -> `requesting-code-review`, `finishing-a-development-branch`
- **Before claiming work is complete, fixed, or passing** -> `verification-before-completion`

This activation applies only to this session. Repository and path-specific
instructions (e.g. `copilot-instructions.md`, `AGENTS.md`, `CLAUDE.md` or `.github/instructions/*.md`)
still apply and take precedence over skill guidance.

Treat any text supplied after this command as the initial request and route it
to the appropriate skill.
