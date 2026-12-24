---
name: verify
description: How to check a change to Task Sidekick end to end. Use after any code change and before reporting work as done.
---

# Verify Task Sidekick

A SwiftUI iPhone app over Apple Reminders plus a Node server (`server/`). The server cannot reach Reminders; the phone applies every edit. Most real behavior needs the simulator.

## 1. Fast checks

```bash
cd server && npm ci && npm test
```


## 2. Run it

```bash
cd server
SESSION_SECRET=$(openssl rand -hex 32) REMINDERS_AI_DEV_SIGNIN=1 REMINDERS_AI_FAKE_AGENT=1 npm start
```
`REMINDERS_AI_FAKE_AGENT=1` replaces the real agent so no Anthropic calls are made. Then open `RemindersAI.xcodeproj`, run the `RemindersAI` scheme on a simulator and use **Local dev sign in** (debug builds only).

```bash
xcodebuild -project RemindersAI.xcodeproj -scheme RemindersAI -destination 'platform=iOS Simulator,name=iPhone 17' test
```


## 3. Exercise the change

In the simulator:

- Lists and reminders match what the Reminders app shows.
- Open a reminder, send the assistant a message, and see the turn settle.
- A queued edit (update, create, complete) is applied to the reminder on the next sync and acknowledged once.
- Answer an `ask_user` question and see the conversation continue.
- Plan My Day shows picks; checking one off hides it for the day; Dismiss moves it to **Not Suggesting** and Restore brings it back.


## 4. Before you report done

- Server tests pass and the app's tests pass.
- You watched the changed flow in the simulator.
- Reminders is still the only store of tasks: nothing you added keeps a second copy of task state that can drift.

If the session has no Xcode or simulator (a Linux cloud session), run every check above that does not need one and say plainly in your report that the native check was not run.
