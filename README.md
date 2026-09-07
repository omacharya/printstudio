# NaviBuTech Designer Studio + Admin Panel

Two surfaces, one configuration. No build step, no dependencies.

| File | Surface |
|---|---|
| `index.html` | **Designer Studio** — what the customer uses |
| `admin.html` | **Admin Panel** — what the print shop uses |

## How they connect

```
Admin Panel  ──edit──►  draft  ──Publish──►  published  ──►  Designer Studio
```

- The admin edits a **draft**. The customer never sees it.
- The admin's own preview pane follows the draft live, as you type.
- Pressing **Publish** promotes the draft and broadcasts it. Every open Studio
  tab updates **without a reload**.

Transport is `BroadcastChannel`, with a `localStorage` storage-event fallback and
a `postMessage` path for the admin's embedded preview.

## What the admin controls

General settings · Canvas & zoom · Top panel · Left panel · Themes ·
Colour palettes · Fonts · Language text references · Page-wise layouts · Products

Every setting can be set for the whole store, or overridden for one product.

## Rules that are enforced, not just documented

- A font cannot be published while a format is missing or its licence is blank.
- Publishing is refused if it would leave the studio unusable, with every reason named.
- A restricted palette replaces the colour picker entirely.

## Run it

Any static server. `python -m http.server 8765` then open `/admin.html`.
