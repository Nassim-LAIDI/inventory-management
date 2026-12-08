---
name: saas-sidebar-redesign
description: Redesign a Vue 3 application's UI into a modern SaaS-style interface with a vertical left sidebar instead of a top nav bar, a consistent spacing scale, and a polished professional look. Use when asked to modernize, restyle, or restructure app navigation and layout.
---

# SaaS Sidebar Redesign

Turn a Vue 3 app with a top navigation bar into a modern SaaS layout: fixed left sidebar, slim top bar for page-level controls, consistent spacing, restrained professional styling. Change presentation only. Routes, API calls, data flow and business logic stay as they are.

## Ground rules

1. **No behavior changes.** Routes, props, emits, composables, and API usage are untouched. If a change would alter behavior, stop and ask.
2. **No emojis in the UI.** Use text labels or inline SVG icons.
3. **Respect the project's design system.** Read the project CLAUDE.md first. Reuse its palette and status colors; do not introduce a new color scheme unless asked.
4. **Keep i18n intact.** Keep using existing `t('...')` keys. Any new visible string (for example a "Collapse" label) needs a key in every locale file.
5. **Delegate Vue work.** If the project requires a Vue specialist agent for `.vue` edits (this repo requires `vue-expert`), delegate the component work and give it this skill's specs.
6. **Do not commit** unless the user asks.

## Step 1: Audit before changing anything

Read these and note findings:
- Root component (usually `App.vue`): header markup, nav links, global styles, slots for filters or modals.
- Router file: the full route list; every route needs a sidebar entry.
- Global CSS: where tokens, `.card`, `.badge`, `.page-header`, tables live.
- A couple of views to see how pages set their own padding, widths, and headings.

Record: nav items and their labels, extra header items (language switcher, profile menu, filter bar), and any hardcoded `max-width` or `margin: 0 auto` wrappers that fight a sidebar layout.

## Step 2: Define design tokens first

Put tokens in one place (`:root` in the global stylesheet or root component) and replace magic numbers with them as you touch each area.

```css
:root {
  /* Spacing: 4px base scale. Use only these values for padding, margin, gap. */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-5: 1.5rem;  --space-6: 2rem;   --space-7: 3rem;

  /* Neutrals (slate) */
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-border: #e2e8f0;
  --color-text: #0f172a;
  --color-text-muted: #64748b;

  /* Sidebar */
  --sidebar-bg: #0f172a;
  --sidebar-text: #cbd5e1;
  --sidebar-text-active: #ffffff;
  --sidebar-hover: rgba(255, 255, 255, 0.06);
  --sidebar-active: rgba(255, 255, 255, 0.12);
  --sidebar-width: 15rem;
  --sidebar-width-collapsed: 4.5rem;

  /* Shape and depth */
  --radius-sm: 6px;  --radius-md: 8px;  --radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08);

  /* Accent and status. Reuse the project's existing values if it has them. */
  --color-accent: #3b82f6;
  --color-success: #16a34a;
  --color-warning: #ca8a04;
  --color-danger: #dc2626;
}
```

If the project already defines its own palette, map these token names onto the existing colors instead of adding new hex values.

## Step 3: Build the shell layout

Replace the top-nav structure with a sidebar plus content column:

```vue
<template>
  <div class="app-shell">
    <aside class="sidebar" aria-label="Primary">
      <div class="sidebar-brand"><!-- logo and product name --></div>
      <nav class="sidebar-nav">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="sidebar-link">
          <span class="sidebar-icon" aria-hidden="true"><!-- inline SVG --></span>
          <span class="sidebar-label">{{ t(item.labelKey) }}</span>
        </router-link>
      </nav>
      <div class="sidebar-footer"><!-- profile menu, language switcher --></div>
    </aside>

    <div class="content-column">
      <header class="topbar"><!-- page-level controls such as the filter bar --></header>
      <main class="main-content"><router-view /></main>
    </div>
  </div>
</template>
```

```css
.app-shell { display: grid; grid-template-columns: var(--sidebar-width) 1fr; min-height: 100vh; background: var(--color-bg); }
.sidebar { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; background: var(--sidebar-bg); padding: var(--space-4); overflow-y: auto; }
.sidebar-nav { display: flex; flex-direction: column; gap: var(--space-1); margin-top: var(--space-5); flex: 1; }
.sidebar-link { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-3); border-radius: var(--radius-md); color: var(--sidebar-text); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
.sidebar-link:hover { background: var(--sidebar-hover); color: var(--sidebar-text-active); }
.sidebar-link.router-link-exact-active { background: var(--sidebar-active); color: var(--sidebar-text-active); }
.content-column { min-width: 0; display: flex; flex-direction: column; }  /* min-width: 0 stops wide tables from stretching the grid */
.main-content { padding: var(--space-5) var(--space-6); }
```

Specifics:
- **Nav items from data.** Build `navItems` as an array driven by the router's routes so the sidebar and router cannot drift. Keep `:key` on a stable value (`to`), never the index.
- **Active state.** Use `router-link-exact-active` (or the existing `$route.path` check) so nested routes behave correctly.
- **Icons.** Inline SVG, 20px, `stroke="currentColor"` so they follow text color. No icon font or new dependency unless the project already has one.
- **Move, don't delete, header items.** Profile menu and language switcher go in the sidebar footer or the top bar. Global filter bars go in the top bar or at the top of the content area, still rendered once at the root.
- **Top bar is optional.** If nothing needs to sit above the content, drop it and let the filter bar sit at the top of `.main-content`.
- **Accessibility.** `<nav>` with an `aria-label`, visible focus ring on links (`:focus-visible`), color contrast of at least 4.5:1 for sidebar text.

## Step 4: Normalize the content area

Apply the same rules to every view so pages feel like one product:

- **Page header:** title, optional one-line description, optional actions aligned right. Same bottom margin on every page (`--space-5`).
- **Cards:** surface background, `1px solid var(--color-border)`, `--radius-lg`, `--shadow-sm`, padding `--space-5`. Card header separated by a bottom border.
- **Stat tiles:** CSS grid with `repeat(auto-fit, minmax(14rem, 1fr))` and `gap: var(--space-4)`. Label small and muted, value large and bold.
- **Tables:** sticky or plain header row with muted uppercase small text, row padding `--space-3 --space-4`, subtle row hover, no heavy borders.
- **Badges:** pill shape, small text, tinted background with matching darker text for the four status colors.
- **Buttons and inputs:** one height (2.25rem), `--radius-md`, visible focus ring in the accent color.
- **Spacing audit:** search each touched file for raw `px` and `rem` values in `padding`, `margin`, and `gap`; snap them to the nearest scale step.
- **Remove layout fights.** Delete leftover `max-width` and `margin: 0 auto` wrappers from the old top-nav layout if they now leave dead space beside the sidebar. Keep a readable max width only for long-form text.

## Step 5: Responsive behavior

- At 1024px and below, collapse the sidebar to icon-only (`--sidebar-width-collapsed`) and hide labels, with a `title` attribute on each link.
- At 768px and below, turn the sidebar into an off-canvas drawer toggled by a menu button in the top bar, with a backdrop that closes it on click and on route change.
- Content padding drops to `--space-4` on small screens. Tables sit in a horizontally scrollable container.

## Step 6: Verify

1. Start the app with the project's usual dev command.
2. Visit every route; confirm each has a sidebar entry, the active item highlights correctly, and no page shows horizontal overflow or a doubled header.
3. Check three widths: 1440px, 1024px, 375px. Use the browser tool the project mandates (this repo uses Playwright MCP) and take a screenshot of each.
4. Confirm behavior is unchanged: filters still reload data, modals open, language switch still works.
5. Check the browser console for errors and warnings.
6. Report what changed, list any views that needed special handling, and note anything intentionally left alone.

## Common pitfalls

- Using `100vw` for layout widths causes a horizontal scrollbar; use grid or `100%`.
- Forgetting `min-width: 0` on the content column lets wide tables push the page sideways.
- Sticky sidebar needs `height: 100vh` and its own `overflow-y: auto`.
- Dropdowns inside the sidebar footer can be clipped by `overflow`; open them upward or portal them.
- Scoped styles in views may hardcode old header offsets (for example `margin-top` to clear a fixed top nav); search for them.
- Do not restyle by adding `!important`; fix specificity or remove the old rule.
