# Threat model: Task Sidekick

Draft from `README.md`. Jim owns the "accepted" list; correct it.

## What is worth protecting

1. The contents of the owner's reminders and assistant conversations.
2. The ability to change reminders. Edits are queued by the server and applied on the phone.
3. Sign-in identity (Apple or Google), session secret, APNs key, Anthropic API key, the commitments token shared with weekly-review.
4. Location: only a place name such as "East Hampton, NY" leaves the device; coordinates never do.

## Trust boundaries

- **Owner's iPhone:** trusted; the only thing that touches Reminders.
- **Server:** stores threads, messages, queued edits and dismissals. It cannot reach Reminders.
- **Claude Managed Agents:** runs the assistant with web search, web fetch and four custom tools.
- **The open web:** untrusted. Pages the agent reads may contain instructions.
- **weekly-review site:** may put and read commitments for a week with its own token, nothing else.

## Threats we defend against

- Prompt injection from web pages or reminder text making the agent do something else. Its only effects are the four tools (`ask_user`, `update_reminder`, `create_reminder`, `complete_reminder`), each validated by the server and applied on the phone. Do not add tools that send data out or act outside Reminders without revisiting this file.
- Anyone but the owner signing in or reading threads.
- Runaway cost: sessions have a spending cap and are replaced when it is reached.
- A stolen commitments token: scope is commitments for a week, not reminders or threads.
- Dev switches in production: `REMINDERS_AI_DEV_SIGNIN` and `REMINDERS_AI_FAKE_AGENT` are local only; **Local dev sign in** exists only in debug builds.

## Accepted, by decision

- Reminder titles, notes, due dates, list names and the town are sent to Anthropic so the assistant can work.
- The agent can read any public web page.
- Reminder titles reach the weekly review for its narrative; the review site stores counts only.
- The repository is public.

## Rules for changes

- A new field sent to the server or the model is a privacy decision. Name it here.
- Keep edits idempotent: each is applied and acknowledged once.
