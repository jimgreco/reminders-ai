# Product principles: Task Sidekick

Draft written from `README.md`. Jim owns this file; correct anything that is not how he thinks about the product.

## What it is

Apple Reminders with an assistant in every item. Open a reminder and ask the assistant to work on it: it researches, asks what it needs to know, edits the reminder, adds follow-ups, and picks the conversation back up when you return.

## Principles

1. **Reminders is the only store of tasks.** The app looks and works like Reminders and never becomes a second task list.
2. **The phone makes every edit.** The assistant's changes are queued and applied through EventKit on the device, then acknowledged.
3. **The assistant asks rather than assumes.** A question pauses the work and reaches you as a push.
4. **Work continues while the app is closed,** and one conversation per reminder resumes where it left off.
5. **Suggestions fit the day and the place.** Plan My Day knows the weekday, the local time and the town, and leaves out what cannot be done from here.
6. **Dismissed means dismissed,** on every device, until restored.
7. **Send the least.** A place name, not coordinates. The first 1,000 characters of notes, not everything. The server stores none of a plan.

## Not goals

- Subtasks (EventKit has no API for them; follow-ups are separate reminders in the same list).
- Replacing the Reminders app for people who do not want an assistant.
