# CalendarJS Examples

A full demo app built with the components from `dist/`: a schedule with a mini calendar,
category filters, view switching (Day / Week / Weekdays), and event creation/editing
through the built-in "Event information" modal.

## Running

Serve the repository root with any static server and open `examples/index.html`:

```bash
npx http-server -p 8080 .
# then open http://localhost:8080/examples/index.html
```

Opening the file directly (`file://`) won't work because the page loads `../dist/index.js`.

## What the example demonstrates

- **Calendar** — inline mini calendar that navigates the schedule to the picked date.
- **Schedule** — week view anchored to the current week with sample events,
  `validRange` (06:00–21:00) and a read-only morning range (06:00–08:00),
  drag-and-drop, drag-to-create, and view switching via the `type` property.
- **Event editor modal** — the bundled `calendarjs.Event` component, wired to the
  "Create Event" button, double-click on an event (`onedition`), and drag-created events.
- **Category filters** — checkbox filters implemented with `getData`/`setData`,
  with live event counts per category.

## Integration notes (gotchas)

These are things the README/docs don't spell out, discovered while building this example:

1. **The event editor modal is not automatic.** The Schedule fires `onedition(self, event)`
   on double-click and after drag-creating an event, but opening an editor is up to you.
   The bundled editor is `calendarjs.Event`; create it once and call
   `editor.open(record, callback)` — the callback receives the edited fields
   (`title`, `date`, `start`, `end`, `location`, `color`).

2. **The editor needs extra LemonadeJS plugins.** Its form uses the Modal, Dropdown and
   Color plugins. The Modal JS is bundled in `dist/index.js`, but Dropdown and Color are
   not, and none of their stylesheets are in `dist/style.css`. This example loads all
   three from the jsDelivr CDN (`@lemonadejs/modal`, `@lemonadejs/dropdown`,
   `@lemonadejs/color`, JS + CSS) plus a few small form utility styles
   (`.lm-form-group`, `.lm-button`, …) that no package ships.

3. **Don't bind `calendarjs.Event` to a variable named `Event`.**
   `const { Event } = calendarjs` at the top level of a script shadows the DOM `Event`
   constructor and breaks anything that calls `new Event(...)` — including the library's
   own event dispatching. Use another name, e.g. `const EventEditor = calendarjs.Event`.

4. **Timeline items need `Date` objects.** `Timeline` sorts its data with
   `item.date.getTime()`, so ISO strings (as shown in the main README) render
   "No records found". Pass `date: new Date(...)` instead.

5. **Icons come from the Material Symbols font.** `dist/style.css` renders the calendar's
   navigation arrows with the "Material Symbols Outlined" font but doesn't bundle it —
   load it yourself (this example uses Google Fonts) or the icons show as raw text
   like `expand_more`.

6. **The schedule's week starts on Sunday.** When generating dates relative to
   "this week", offset from Sunday, not Monday, or events land in the previous week.
