# Accessibility report (axe-core)

Automated accessibility check of every page in `site/`, run with axe-core 4.10.2 in the browser at the default desktop state.

| Page | Violations | Passes | Incomplete (needs manual review) | Not applicable |
|---|---|---|---|---|
| `index.html` (home) | 0 | 44 | 2 | 44 |
| `projects.html` | 0 | 39 | 1 | 49 |
| `project.html` (case study) | 0 | 42 | 2 | 47 |
| `art.html` | 0 | 34 | 1 | 54 |
| `ai.html` | 0 | 40 | 2 | 47 |
| `404.html` (unknown URL) | 0 | 17 | 1 | 72 |

## What this means

- **No automated violations** were found on any page.
- **Incomplete** results are checks axe could not decide on its own, such as color contrast over images or animated backgrounds. They need a person to look at them.
- **Passes** are rules that were checked and met. **Not applicable** means the rule has no matching element on that page.

## Limits

- Automated tools catch only part of WCAG. Keyboard flow, screen reader behavior, focus order and meaning still need manual testing.
- The check ran on the default page state. Menus, the animated fish and other interactive states were not tested.
- The check ran in the desktop viewport only.
