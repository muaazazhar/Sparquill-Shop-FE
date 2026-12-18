# @/brand

Shared brand system for **Sparquill** products:

| Product | Role |
|---------|------|
| Sparquill | Parent company |
| Sparquill Shop | Commerce |
| Sparquill Stock | Workflow |
| Sparquill Talent | Recruiting |

Designed as one ecosystem (Notion / Linear / Stripe / Vercel / Atlassian cohesion).

---

## Geometric logo language

All marks share:

- ViewBox `0 0 32 32`
- Stroke width `1.75`
- Identical rounded hexagon shell
- `stroke-linecap` / `stroke-linejoin` = `round`

| Mark | Meaning |
|------|---------|
| Sparquill | Hex + crystalline N facet |
| Sparquill Shop | Hex + geometric shopping bag |
| Sparquill Stock | Hex + workflow nodes |
| Sparquill Talent | Hex + person / briefcase |

### Assets

```
assets/
  logos/mark/          # SVG marks (color, ink, dark)
  logos/lockup/        # Mark + wordmark
  favicon/             # App icons per product
  loading-*.svg        # Pulsing loading marks
```

---

## Color system

| Token | Hex |
|-------|-----|
| Primary | `#0F7A5F` |
| Secondary | `#52615A` |
| Accent | `#1F6F8B` |
| Success | `#2E8540` |
| Warning | `#B7791F` |
| Danger | `#C8372D` |
| Background | `#F7F6F2` |
| Dark Background | `#16191D` |
| Surface | `#FFFFFF` |
| Dark Surface | `#1F2328` |
| Border | `#E3E1DB` |
| Primary Text | `#16191D` |
| Secondary Text | `#5F6368` |

Use `palette` / `--nl-*` CSS variables. Never hardcode hex in UI.

---

## Typography

| Role | Family |
|------|--------|
| Headings | Host Grotesk |
| Body | Inter |
| Numbers / code | Atkinson Hyperlegible Mono |

```ts
import { fontFamilies } from '@/brand';
```

```css
@import '@/brand/css/fonts.css';
@import '@/brand/css/tokens.css';
```

---

## Icons

Lucide React with shared defaults:

```ts
import { ShoppingBag } from 'lucide-react';
import { ICON_DEFAULTS } from '@/brand';

<ShoppingBag {...ICON_DEFAULTS} size={18} />
```

---

## Ant Design v5 themes

```tsx
import { ConfigProvider, theme as antdTheme } from 'antd';
import { lightTheme, darkTheme, cssVariables } from '@/brand';

const isDark = mode === 'dark';

<ConfigProvider
  theme={{
    ... (isDark ? darkTheme : lightTheme),
    algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
  }}
>
  ...
</ConfigProvider>
```

Apply CSS vars:

```ts
Object.entries(cssVariables[mode]).forEach(([k, v]) => {
  document.documentElement.style.setProperty(k, v);
});
document.documentElement.setAttribute('data-theme', mode);
```

---

## Design tokens

```ts
import {
  designTokens,
  palette,
  spacing,
  radius,
  shadows,
  motion,
  componentTokens,
} from '@/brand';
```

Includes:

- Spacing scale (4px base)
- Radius scale
- Typography scale
- Shadow scale
- Motion durations / easing
- Button, form, table, modal, card, notification, skeleton, glass tokens

---

## React components

```tsx
import { BrandLogo, LoadingLogo } from '@/brand';

<BrandLogo product="shop" withWordmark withCompany />
<LoadingLogo product="shop" fullscreen />
```

---

## Install in a product app

From a sibling repo (file dependency):

```bash
# package.json
"@/brand": "file:../brand-brand"
```

Or copy `src/brand` into each FE (Sparquill Shop already uses this pattern).

---

## Brand principles

- Modern, minimal, professional, technology-first
- No playful illustrations
- No gradient-heavy UI
- No cartoon icons
- Lots of whitespace, subtle shadows, rounded corners
- Glassmorphism only on chrome (headers / floating panels)
- Light + dark themes from the same token set
