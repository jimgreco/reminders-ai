// The reminders snapshot for the weekly review. The iPhone sends its open
// reminders and the ones completed in the last 30 days (title, list and dates;
// never notes); the review site reads the latest one with its own token and
// works out the week from it. The "Weekly Commitments" list is left out by the
// phone: those are scored on their own.

export const MAX_SNAPSHOT_ITEMS = 1000;
const MAX_TITLE = 200;
const MAX_LIST = 100;
const DUE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/;

export class SnapshotError extends Error {}

// One line of plain text: no control characters or line breaks.
function line(value, max) {
  if (typeof value !== "string") return "";
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function instant(value, name, { required }) {
  if (value === undefined || value === null || value === "") {
    if (required) throw new SnapshotError(`${name} is required`);
    return null;
  }
  const date = typeof value === "string" ? new Date(value) : new Date(NaN);
  if (Number.isNaN(date.getTime())) throw new SnapshotError(`${name} must be a date`);
  return date.toISOString();
}

function items(value, name, completed) {
  if (!Array.isArray(value) || value.length > MAX_SNAPSHOT_ITEMS) {
    throw new SnapshotError(`${name} must be a list of at most ${MAX_SNAPSHOT_ITEMS}`);
  }
  return value.map((item, index) => {
    const at = `${name}[${index}]`;
    if (!item || typeof item !== "object") throw new SnapshotError(`${at} must be an object`);
    const due = item.due === undefined || item.due === null ? "" : item.due;
    if (typeof due !== "string" || (due && !DUE.test(due))) throw new SnapshotError(`${at}.due must be YYYY-MM-DD or YYYY-MM-DDTHH:MM`);
    return {
      title: line(item.title, MAX_TITLE) || "Untitled",
      list: line(item.list, MAX_LIST),
      due,
      created: instant(item.created, `${at}.created`, { required: false }),
      ...(completed ? { completedAt: instant(item.completedAt, `${at}.completedAt`, { required: true }) } : {})
    };
  });
}

/** What the iPhone sends: { timeZone, open: [...], completed: [...] }. */
export function validateSnapshot(body) {
  const timeZone = line(body?.timeZone, 64);
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
  } catch {
    throw new SnapshotError("timeZone must be an IANA time zone");
  }
  if (!timeZone) throw new SnapshotError("timeZone is required");
  return { timeZone, open: items(body.open, "open", false), completed: items(body.completed, "completed", true) };
}
