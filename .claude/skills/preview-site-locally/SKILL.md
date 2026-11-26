---
name: preview-site-locally
description: Use before trying to serve this static site locally or verify a CSS/HTML/JS change visually (e.g. "lance le site", "teste dans le navigateur", "vérifie que ça marche", checking a layout/CSS fix). Documents the local-server command used for this project, and the established fact that there is no working browser-automation/screenshot tool here (no chromium-cli, no Playwright/Puppeteer, and Safari automation via osascript+screencapture produces blank unusable captures) — read this FIRST to skip straight to "ask the user to test and screenshot" instead of re-discovering these dead ends through trial and error.
---

# Preview this static site locally

This project has **no build step** — it's plain HTML/CSS/JS served as static
files. Two separate problems come up whenever a task calls for "running" or
"visually checking" it, and both took a lot of back-and-forth to establish
once. Don't redo that work.

## 1. Serving it locally

A plain local server is enough — no bundler, no watch mode needed:

```bash
cd "<project root>" && python3 -m http.server 8123 &
sleep 1
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8123/index.html
```

Confirm the server answers (the curl status code), do whatever needed it,
then stop it:

```bash
pkill -f "http.server 8123"
```

If starting a local server is ever refused in a given session, don't retry
variations of the command — just tell the user and ask them to start it, or
to test directly in their own browser instead (see below, that's usually
the better path anyway).

## 2. There is no visual-verification tool here — stop trying to build one

This sandbox has **no way for Claude to see a rendered page**. Confirmed this
session, in order:

1. `chromium-cli` (the tool the bundled `/run` skill recommends for
   browser-driven apps) is **not installed** — `command not found`.
2. Playwright and Puppeteer are **not installed** (`npm ls -g` shows
   neither), and `npx playwright` stops to ask for an install confirmation
   rather than just working.
3. Driving the user's real Safari via `osascript` (`tell application "Safari"
   to open location ...`) and then capturing it with `screencapture -x`
   **runs without error but returns a blank frame** — just the desktop
   wallpaper and menu bar, no window content. Tried multiple variants
   (plain activate, setting window bounds, getting the window id for a
   targeted `-l<id>` capture). All blank. `System Events` calls to force
   window focus also fail outright with an accessibility-permissions error.

Conclusion: this sandbox has no real compositing display attached, even
though `osascript` can technically address the user's live Safari. **Do not
spend tokens re-trying chromium-cli / Playwright / Puppeteer install /
osascript+screencapture.** None of them produce a usable screenshot here.

**What actually works:** ask the user (Alice) to reload the page in her own
browser and paste a screenshot. That's the only reliable visual-verification
path for this project. Treat a CSS/layout fix as *unverified* until she
confirms it — don't claim success from reasoning about the CSS alone, but
also don't waste a turn trying to self-verify with tooling that's already
known not to work here.

If the environment changes (e.g. a future session finds a working browser
tool installed), update this file rather than rediscovering the same dead
ends again.

## CSS gotcha found this session: Grid rows collapsing to ~0 height

Worth knowing before touching `.cartes` / `.detail-panel` layout in
`main.css` (the desktop two-column panel in `projets.html`) again:

Giving a CSS Grid item a **top-down forced height** — `align-items: stretch`
(the Grid default), an explicit `height`/`height: 100%`, or a stretched flex
child — combined with that item's own children having `overflow: hidden`
(true here: `.image-container` cards), triggers the spec's **"automatic
minimum size is 0 for non-visible overflow"** rule. The moment content
exceeds the available space, Grid's `auto` row tracks collapse toward zero
instead of just overflowing — cards render as thin crushed bars instead of
their real height.

The fix that works here: never force the grid container's height top-down.
Use `align-items: start` (natural, un-stretched sizing) on the parent grid,
then cap the child with `max-height` + `overflow-y: auto` — `max-height`
only clips *after* layout, it doesn't feed a shrunk "available space" back
into the child's own content-sizing pass, so the collapse rule never
triggers. If you also want the block to fill empty space when its content is
*shorter* than the cap (e.g. so two side-by-side panels have aligned
bottoms), add `min-height` set to that same value — safe, because the
collapse bug only fires when content *exceeds* the available space, never
the reverse.
