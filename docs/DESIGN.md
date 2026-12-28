# Design principles: Task Sidekick

Draft from `README.md`. This file is thin because the visual rules were not written down anywhere I could read; Jim should add them.

## Reference

The Apple Reminders app. Lists, rows, checkboxes and detail screens should look and behave the way Reminders does. When unsure, match Reminders.

## Patterns

- The assistant lives inside a reminder, as a thread on that item. It is not a separate chat tab.
- Questions from the assistant are presented as questions to answer, not as chat noise.
- Plan My Day is one card at the top of the home screen: up to six picks, each with why and a first step.
- **Not Suggesting** sits at the bottom of the plan, with Restore.
- Checking a reminder off plays before it is written: the circle fills with a light tap, the row stays for about a second (tap again to take it back), then it leaves the list. A repeating reminder fills the same way, then empties beside its next date. One control (`CheckCircle`) does this everywhere a reminder has a circle.

## Rules

- Use system components, system colors and Dynamic Type.
- An edit the assistant made must be visible as an edit, not silently applied.
- Never show a state the phone has not confirmed (an edit is "queued" until EventKit applied it).
