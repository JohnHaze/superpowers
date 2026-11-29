---
name: deactivate-superpowers
description: Opt out of the Superpowers skill workflows for this session
---


Superpowers skills are **deactivated** for this session. From now on, do not
invoke or follow the `using-superpowers` skill, and do not proactively invoke
any other Superpowers skill on your own initiative, even if a skill
description says "MUST" or "Use when starting any conversation."

This overrides any prior activation in this session, including:

- an earlier `/activate-superpowers` or `/implement-feature` invocation, and
- automatic activation via `SUPERPOWERS_AUTOLOAD` (the session-start hook
  injecting the full `using-superpowers` skill).

Exception: if the user explicitly names a skill (for example "use
systematic-debugging"), load and follow only that skill for that request.

This deactivation applies only to this session. Repository and path-specific
instructions (e.g. `copilot-instructions.md`, `AGENTS.md`, `CLAUDE.md` or
`.github/instructions/*.md`) still apply and take precedence over skill
guidance.

Confirm to the user in one line that Superpowers skills are now inactive for
the rest of this session.
