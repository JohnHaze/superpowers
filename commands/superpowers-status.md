---
description: Report whether Superpowers skills are opted in for this session, and whether the plugin is installed
---

Report the current Superpowers opt-in status. Do not invoke or load any skill;
only inspect and report state.

1. **Installed?** Check whether the `superpowers` plugin is present (for
   example, whether `using-superpowers`, `brainstorming`, and
   `systematic-debugging` are available). If not, say so, point to the
   consuming repository's `SUPERPOWERS_SETUP.md` if it exists or to the
   Superpowers README's installation instructions, and stop.

2. **Active?** Check earlier turns and the conversation summary, in
   chronological order (a later command overrides an earlier one):
   - Report **Active** if `/activate-superpowers` or `/implement-feature`
     activated the session, or if `using-superpowers` was explicitly loaded
     and is being followed. This takes precedence over an earlier inactive notice.
   - Report **Inactive (deactivated)** if `/deactivate-superpowers` was run
     after any activation (manual or autoload) and nothing has re-activated
     the session since.
   - Otherwise, report **Inactive (opt-in required)** if the plugin's
     `hooks/session-start` injected a `<superpowers-inactive>` notice.
   - Report **Active (autoload)** if the hook instead injected the full
     `using-superpowers` skill automatically, and note that
     `SUPERPOWERS_AUTOLOAD` enabled it.
   - If there is no clear evidence, say the session status is unknown.

3. **How to activate/deactivate:** Use `/activate-superpowers` for the rest of
   this session, or `/implement-feature <Jira URL or key>` for Jira-driven
   work. Use `/deactivate-superpowers` to opt back out for the rest of the
   session, even overriding autoload. To use only one skill without
   activating the session, name it explicitly (e.g. "use
   systematic-debugging"). A new session starts inactive unless autoload is
   enabled.

4. **Available skills:** If asked for more detail, list the Superpowers
   skills available in this session without invoking any of them.

Keep the report to a few lines unless the user asks for more detail.
