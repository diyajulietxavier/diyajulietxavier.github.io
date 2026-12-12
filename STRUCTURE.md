# Project Structure

Conventions for this site. Read this before adding a file — it answers "where does this go?"

**Stack:** React + Vite, CSS Modules, deployed to GitHub Pages.

**Core rule:** logic in one file, styles in a sibling file. `Button.jsx` never contains CSS.

---

## Folder layout

```
.
├── public/                  # Served as-is, never imported. favicon, robots.txt, resume.pdf
├── src/
│   ├── assets/              # Imported by code — images, fonts, icons, svgs
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── components/          # Reusable, presentational. Knows nothing about the page it's on
│   │   └── Button/
│   │       ├── Button.jsx
│   │       ├── Button.module.css
│   │       └── index.js
│   ├── templates/           # Page shells — header/footer/nav wrappers. Renders children
│   │   └── MainLayout/
│   │       ├── MainLayout.jsx
│   │       ├── MainLayout.module.css
│   │       └── index.js
│   ├── screens/             # One per route. Composes components, owns page state
│   │   └── Home/
│   │       ├── Home.jsx
│   │       ├── Home.module.css
│   │       ├── index.js
│   │       └── sections/     # Screen-only pieces, not reusable elsewhere
│   │           └── Hero/
│   ├── helpers/             # Pure functions. No React, no JSX
│   │   ├── formatDate.js
│   │   └── cn.js
│   ├── hooks/               # Reusable stateful logic — useMediaQuery, useScrollLock
│   ├── constants/           # Frozen values — routes, breakpoints, social links
│   ├── data/                # Site content as data — projects.js, experience.js
│   ├── styles/              # Global stylesheets only
│   │   ├── tokens.css        # CSS custom properties: color, space, type, radius
│   │   ├── reset.css
│   │   └── global.css        # Imports the two above + base element styles
│   ├── App.jsx
│   └── main.jsx             # Entry. Mounts React, imports global.css
├── index.html
├── vite.config.js
└── STRUCTURE.md
```

Create folders **when first needed**. Don't scaffold empty directories — an empty `hooks/` is noise until there's a hook.

---

## What goes where

| Folder | Holds | Test for belonging |
| --- | --- | --- |
| `components/` | Button, Card, Tag, Modal, Icon | Could another site use this unchanged? |
| `templates/` | MainLayout, BlankLayout | Does it wrap `children` and provide chrome? |
| `screens/` | Home, About, Projects, Contact | Does a route point at it? |
| `screens/*/sections/` | Hero, ProjectGrid, ContactForm | Big, but only ever used on this one screen |
| `helpers/` | formatDate, slugify, cn | Pure in → out, no React import |
| `hooks/` | useMediaQuery, useTheme | Stateful logic reused across components |
| `constants/` | ROUTES, BREAKPOINTS, SOCIALS | Never changes at runtime |
| `data/` | projects, experience, skills | Content you'd edit to update the site |

**When a section becomes reusable**, move it from `screens/X/sections/` up to `components/`. Moving up is normal; don't pre-empt it.

---

## Naming

| Thing | Convention | Example |
| --- | --- | --- |
| Component folder & file | PascalCase | `ProjectCard/ProjectCard.jsx` |
| Style file | Matches its component | `ProjectCard.module.css` |
| Helper / hook file | camelCase | `formatDate.js`, `useTheme.js` |
| Constants file | camelCase file, SCREAMING exports | `routes.js` → `export const ROUTES` |
| CSS class | camelCase (it's a JS property) | `.cardTitle`, `.isActive` |
| Boolean prop | `is` / `has` prefix | `isDisabled`, `hasIcon` |

---

## The component contract

Every component folder has three files:

```jsx
// components/Button/Button.jsx
import styles from './Button.module.css';

export default function Button({ variant = 'primary', children, ...rest }) {
  return (
    <button className={`${styles.root} ${styles[variant]}`} {...rest}>
      {children}
    </button>
  );
}
```

```css
/* components/Button/Button.module.css */
.root {
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  font: inherit;
}

.primary { background: var(--color-accent); color: var(--color-on-accent); }
.ghost   { background: transparent; color: var(--color-accent); }
```

```js
// components/Button/index.js
export { default } from './Button';
```

The `index.js` keeps imports clean: `import Button from '@/components/Button'`.

---

## Styling rules

1. **No hard-coded values.** Colors, spacing, radii, and font sizes come from `tokens.css`. If a value isn't there, add it there first.
2. **No cross-component selectors.** A component styles itself and nothing else. Layout spacing is the parent's job — pass it down with a wrapper, never with `.card { margin-top: 40px }`.
3. **`global.css` is for element defaults only** — `body`, `a`, `h1`–`h6`, `::selection`. Everything else is a module.
4. **Dark mode via tokens.** Redefine custom properties under `@media (prefers-color-scheme: dark)`; never duplicate component CSS.
5. **Mobile-first.** Base styles target small screens; `min-width` queries scale up.

---

## Imports

Alias `@` → `src/` in `vite.config.js` so imports don't become `../../../`:

```js
resolve: { alias: { '@': path.resolve(__dirname, './src') } }
```

Order imports in every file:

```jsx
import { useState } from 'react';          // 1. external
import Button from '@/components/Button';  // 2. internal
import { formatDate } from '@/helpers';    // 3. helpers / constants / data
import heroImg from '@/assets/images/hero.png'; // 4. assets
import styles from './Home.module.css';    // 5. styles — always last
```

---

## Adding a new screen

1. `src/screens/NewScreen/` → `NewScreen.jsx`, `NewScreen.module.css`, `index.js`
2. Add the path to `src/constants/routes.js`
3. Register the route in `App.jsx`
4. Add the nav entry in `templates/MainLayout`

## Adding a new component

1. `src/components/NewThing/` → the three files
2. Style with tokens only
3. Keep it dumb — props in, markup out. State belongs to the screen.
