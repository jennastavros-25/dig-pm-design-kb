---
type: context
id: dig-one-design-system
name: "Dig One Design System"
version: "1.0"
description: "Complete reference for Dig One / Upsiide design system: tokens, typography, colors, components, icons. Load for any design, UI copy, or prototyping task."
---

# Dig One / Upsiide — Design System Reference
> For Claude Code agents. Everything needed to build pixel-accurate UI without looking up Figma.

**Product:** Upsiide — research/survey platform by Dig Insights
**Figma component library:** `https://www.figma.com/design/3oBPdE8wtDOSHC68sX2K4q`
**Figma tokens/styles file:** `https://www.figma.com/design/ZxWfzNzSDU4EEcpXAELUpc`

---

## 1. Core Principles

- **Font:** Poppins only (Google Fonts). Two weights: 400 Regular, 600 SemiBold.
- **Icons:** Google Material Symbols Outlined, `opsz=20 wght=400 FILL=0 GRAD=0`. Always 16px unless specified.
- **Radius scale:** `xxs`=2px · `xs`=4px · `s`=8px · `m`=10px · `l`=16px · `circle`=999px
- **All interactive hover states** use a translucent overlay layered over the base BG (never change the BG color itself):
  - `palette-interactive/primary` = `rgba(59,59,59,0.07)` — standard hover
  - `palette-interactive/secondary` = deeper (~0.10) — pressed/open states
  - `palette-interactive/tertiary` = deepest — furthest open/active state
- **The "Question area"** (white card) is always `border-radius/l` = 16px with `overflow: hidden`.
- **Never mix typography weights** within a token — use the token, not raw values.

---

## 2. Design Tokens

### Typography (all Poppins)

| Token | Weight | Size | Line-height |
|---|---|---|---|
| `H2` | 600 | 20px | 30px |
| `H3` | 600 | 17px | 26px |
| `H4` | 600 | 14px | 21px |
| `body-s` | 400 | 14px | 21px |
| `body-bold-s` | 600 | 14px | 21px |
| `button-s` | 600 | 14px | 21px |
| `caption` | 400 | 12px | 18px |
| `caption-bold` | 600 | 12px | 18px |
| `tiny` | 400 | 10px | 15px |
| `tiny-bold` | 600 | 10px | 15px |
| `button-xs` | 600 | 12px | 18px |

### Content / Text Colors

| Token | Value | Usage |
|---|---|---|
| `palette-content/primary` | #3B3B3B | Default text, icons |
| `palette-content/secondary` | #626262 | Labels, secondary text |
| `palette-content/tertiary` | #A7A7A7 | Placeholders, hints |
| `palette-content/disabled` | #BABABA | Disabled text |
| `palette-content/invert` | #FFFFFF | Text on dark/colored BG |
| `palette-content/accent-strong` | #008855 | Active/accent text (green) |
| `link` | #008855 | Hyperlinks |

### Background Colors

| Token | Value | Usage |
|---|---|---|
| `palette-background/primary` | #FFFFFF | Cards, inputs, modals |
| `palette-background/tertiary-light` | #FAFAFA | App shell, page BG |
| `palette-background/tertiary` | #F4F4F4 | Secondary surfaces, table headers |
| `palette-background/strong` | #E8E8E8 | Selected list items |
| `palette-background/accent` | #28B681 | Primary green buttons |
| `palette-background/accent-light` | #E3F4EC | Active tabs, badge BG, emoji containers |
| `palette-background/accent-strong` | #008855 | Hover on primary green |
| `palette-background/active` | #E3F4EC | Active tab background (same as accent-light) |
| `palette-background/strong-transparent` | rgba(59,59,59,0.07) | Active side nav items |
| `palette-background/disabled` | #F5F6F8 | Disabled inputs |

### Border Colors

| Token | Value | Usage |
|---|---|---|
| `palette-border/primary` | #E8E8E8 | Default borders everywhere |
| `palette-border/secondary` | #BABABA | Hover borders, unchecked checkboxes |
| `palette-border/disabled` | #F5F6F8 | Disabled component borders |
| `palette-border/brand` | #28B681 | Selected/focused borders |
| `palette-border/white` | #FFFFFF | Avatar rings |

### Brand Colors

| Token | Value |
|---|---|
| `palette-brand/dig-logo` | #FF4610 (Dig orange — avatars, logo mark) |
| `background/brand` | #008855 (dark green) |
| `background/brand-light` | #28B681 (medium green) |
| `brand/brand-strong` | #005832 (darkest green — active press) |
| `palette-brand/logo` | #26D9A1 (Upsiide light green) |

### Semantic / State Colors

| Category | BG token | BG hex | Text/icon | Text hex |
|---|---|---|---|---|
| Success | `palette-success/light` | #E3F4EC | `positive` | #28B681 |
| Warning | `palette-alert/light` | #FFF1CB | `warning` | #FFC72F |
| Error | `palette-error/light` | #FFEAED | `negative` | #FF3C41 |
| Info | `Info/Background` | #E6F2F5 | `palette-info/icon` | #6EB3C2 |

### AI Gradient (for AI components only)

```
from: #D9A6FF (purple)  →  to: #F68084 (pink/red)
BG token: decoration/raspberry-4 = #FFF2F4
Shadow: 0px 4px 12px 4px rgba(255,87,89,0.12)
```

### Shadows

| Token | Value |
|---|---|
| `Shadow/Active` / `s1` | drop-shadow(0 2px 5px rgba(0,0,0,0.10)) |
| `s2` | 0px 5px 12px rgba(0,0,0,0.16) |
| AI shadow | 0px 4px 12px 4px rgba(255,87,89,0.12) |

### Tag Decoration Colors (11 styles)

| Style | BG hex | Text hex |
|---|---|---|
| Red (raspberry) | #FBE3EC | #764040 |
| Orange | #FFE9CE | #6C3E09 |
| Brown (yellow) | #FFF1CB | #684924 |
| Green (lime) | #F2FAD6 | #36420A |
| Blue | #DEEFF3 | #0D4A61 |
| Dark Blue (skyblue) | #E7F0FF | #113B6D |
| Pink (purple) | #FFEEFD | #621F68 |
| Purple (violet) | #DEDEFF | #2A2A78 |
| Grey | #F4F4F4 | #3B3B3B |
| Outlined white | transparent + white border | #3B3B3B |
| Outlined grey | transparent + #E8E8E8 border | #3B3B3B |

---

## 3. Component Library

### Toggle

Props: `On/Off`, `Size` (XS | S), `State` (Resting | Hover | Disabled)

| Size | Overall | Track | Controller | Radius | Label font |
|---|---|---|---|---|---|
| XS | 24×24px | 12×22px | 10×10px | 10px | caption 12px |
| S | 32×32px | 16×30px | 14×14px | 10px | body-s 14px |

| State | On track BG | Off track BG |
|---|---|---|
| Resting | #28B681 | #A7A7A7 |
| Disabled | #E3F4EC | #E8E8E8 |
| Controller | always white | always white |

---

### Inputs

All inputs share: white BG · 1px `#E8E8E8` border · `border-radius/xs` 4px · label caption 12px #3B3B3B · 4px label gap · placeholder #A7A7A7.

| State | Border |
|---|---|
| Resting / Hover / Typing | #E8E8E8 (typing border turns #28B681) |
| Disabled | #F5F6F8 BG + #F5F6F8 border |
| Destructive | #E0161C border + tiny error text below |

**Input subtypes:**
- **InputNumeric** — XS: 24px h · S/M: 32px h · 70px wide · caption 12px
- **Input Regular / Search** — standard text/search field
- **Input Dropdown** — Single select or Multi select; states include Open
- **TextArea** — 380px wide · min 63px h · 12px padding · body-s 14px

---

### Checkbox

Size: 12×12px box · 18px row height · `border-radius/xxs` 2px · caption 12px label · 4px gap

| State | BG | Border | Icon |
|---|---|---|---|
| Checked / Resting | #28B681 | none | white checkmark |
| Unchecked / Resting | none | 1px #BABABA | — |
| Indeterminate | #28B681 | none | white dash |
| Hover | same + interactive overlay | — | — |
| Disabled | #F5F6F8 | #F5F6F8 | #BABABA |

---

### Radio Button

Size: 16×16px icon · 18px row height · caption 12px label · 4px gap

| State | Icon | Color |
|---|---|---|
| On / Resting | `radio_button_checked` | #28B681 |
| Off / Resting | `radio_button_unchecked` | #626262 |
| Disabled | either icon | #BABABA |

---

### Buttons (`ButtonNew`)

Props: `style` · `state` (Resting/Hover/Pressed/Disabled) · `size` · `type` (Text Only/Icon Left/Icon Right/Icon Only/Two icons)

**Size S (most common):** height 32px · px-12px · border-radius/xs 4px · button-xs font 12px SemiBold

| Style | BG (resting) | Text | Border |
|---|---|---|---|
| Primary | #28B681 | white | none |
| Secondary | #F4F4F4 | #3B3B3B | none |
| Outline | white | #3B3B3B | 1px #E8E8E8 |
| Ghost | transparent | #3B3B3B | none |
| White | white | #3B3B3B | none |
| Accent | #28B681 | white | none |
| Destructive | #FF3C41 | white | none |

All hover states add `palette-interactive/primary` overlay. Pressed adds `palette-interactive/secondary`.
Disabled: `#F5F6F8` BG · `#BABABA` text (all styles).

Primary green hover → #008855. Active → #005832.

---

### Pills (`Pills horizontal`)

Props: `size` (M | XS) · `state` (Active/Resting/Hover/Disabled) · icon position · `showNumbers`

| Size | Height | H-padding | Label font | Number font |
|---|---|---|---|---|
| M | 36px | 16px | body-s 14px | caption 12px |
| XS | 24px | 12px | caption 12px | tiny 10px |

Radius: 4px. Gap: 4px.

| State | BG | Text |
|---|---|---|
| Active | #E3F4EC | #008855 |
| Resting | white | #3B3B3B |
| Hover | white + interactive overlay | #3B3B3B |
| Disabled | #F5F6F8 | #BABABA |

---

### Tabs (`Tabs horizontal`)

Container: 32px tall · #F4F4F4 BG · 4px radius · 2px padding · 2–8 items.
Each tab item: 28px tall · px-16 py-4 · 4px radius · caption-bold 12px SemiBold.

| State | BG | Text |
|---|---|---|
| Active | white | #3B3B3B |
| Resting | none | #626262 |
| Hover | none + interactive overlay | #3B3B3B |
| Disabled | none | #BABABA |

**Tabs vs Pills:** Tabs live inside a grey container pill; Pills have no container, active = green tint.

---

### Tags

Props: `style` (11 colors) · `size` (S | XS) · `iconLeft` · `iconRight` · `secondText`

| Size | Height | H-padding | V-padding | Radius |
|---|---|---|---|---|
| S | 20px | 8px | 2px | 2px |
| XS | 16px | 8px | 0px | 2px |

Font: tiny 10px / tiny-bold 10px for secondText. Icon: 12×12px. Gap: 4px.
(See §2 for all 11 color styles.)

---

### Avatar

Props: `type` (Round | Square) · `content` (text | icon | image) · `size` (S | M | L)

| Size | Dimensions | Font |
|---|---|---|
| S | 24×24px | caption 12px |
| M | 32×32px | body-s 14px |
| L | 48×48px | 18px/27px |

BG: text/icon → #28B681; image → #008855. Text: white. Border: 2px white ring.
Round: 999px radius. Square radius: S=2px · M=4px · L=8px.

**Active Users sub-component** — always S (24px), avatars overlap by 6px margin-right: -6px.

---

### Pagination

Structure: `[‹ Prev]` · "Page" · `[PageNumber]` · "of N" · `[Next ›]`
Height: 24px. Gap: 24px between switchers and page area.

PageNumber: 24×24px · 4px radius · caption 12px.
PageSwitcher: 24×24px · 4px radius · 20×20px chevron icon.

---

### Dropdown (`Dropdown list`)

Container: 300px wide · white · 4px radius · shadow `0px 5px 12px rgba(0,0,0,0.16)`.
List items: 280×26px · caption 12px · px-8 py-4 · 8px gap.

| Item state | BG |
|---|---|
| Resting | white |
| Hover | rgba(59,59,59,0.07) |
| Selected | #E8E8E8 |

Multi-select variant adds 12×12px checkbox on left.
Optional `showHeader`: search input at top. Optional `showFooter`: toggle row at bottom.

---

### Date Picker

Container: white · 1px #E8E8E8 border · 4px radius · shadow s2.
Calendar cell: 38×38px · caption 12px. Selected = green circle, white text. Range = #F4F4F4 BG.

---

### AI Badge

Single badge: "AI" text + `auto_awesome` icon with AI gradient fill. BG: #FFF2F4.

| Size | Height | H-pad | Radius | Font | Icon |
|---|---|---|---|---|---|
| M | 24px | 6px | 4px | body-s 14px | 16×16px |
| S | 20px | 6px | 4px | caption 12px | 12×12px |
| XS | 16px | 6px | 2px | tiny 10px | 10×10px |

---

### AI Disclaimer

Fixed size ~97×24px · 8px h-pad · 4px v-pad · 4px radius.
BG: rgba(59,59,59,0.04). Icon: `info` 12×12px #626262. Text: "AI Disclaimer" tiny 10px #626262.
Hover: dark tooltip appears (BG rgba(59,59,59,0.7) + blur 2px · 195px wide · caption 12px white).

---

### AI Improve Button

Props: `size` (S | XS) · `state` · `text` (bool — show label)

| Size | Height | Icon | Label |
|---|---|---|---|
| S | 32px | auto_awesome 20px | "Improve with AI" button-s 14px |
| XS | 28px | auto_awesome 20px | "Improve with AI" button-xs 12px |

Border: 1px AI gradient (purple→pink). BG: white with 5% AI gradient overlay.
Hover adds AI shadow. Pressed BG → #FFF2F4. Disabled: all grey.

---

### AI Improve Prompt

Container: 488px wide · white · 1px #E8E8E8 · 10px radius · shadow s2. Padding: 8px top/16px sides/bottom.

Three zones:
1. **Header** (32px): "Improve with AI" body-bold-s + × close button
2. **Content box** (hug, max 400px scrollable):
   - Optional original text preview: #F4F4F4 BG, body-s #626262
   - Input area: px-12 py-8, body-s 14px placeholder #A7A7A7
   - Actions bar: quick-prompt tags (grey, 20px, tiny 10px) + Send button 32×32px
3. Send button BG: #F5F6F8 when empty → #28B681 when text entered.
   Focus border: 1px #28B681.

---

### AI Improve Confirmation

Floating toolbar · white · 40px tall · px-8 py-4 · 4px radius · AI shadow.

Left: `auto_awesome` 20×20px.
Center: "Suggested" / "Original" tab switcher (#F4F4F4 outer, white active, caption-bold 12px).

**Contextual** (small edits): optional reload (🔄) + check ✓ + optional feedback (👍👎) + close ×.
**Whole story** (bulk): replaces ✓ with "Accept all" (`done_all` icon + label).
All action buttons: 32×32px · 4px radius. Action BGs: #F4F4F4. Feedback/close BGs: white.

---

### Modal

Props: `size` (S | M | L) · `scroll` (bool, M/L only)

| Size | Width | Height |
|---|---|---|
| S | 500px | hug content |
| M | 700px | hug (~668px) |
| L | 1140px | 700px fixed |

Container: white · 1px #E8E8E8 · 8px radius · overflow hidden.

**Header:** Title H4 (S/M) or H3 (L) #3B3B3B · Subtitle caption (S/M) or body-s (L) #626262.
**Body:** S = plain text slot; M/L = content slot with top/bottom #E8E8E8 borders.
**Footer (right-aligned):** Cancel (white/outline) + CTA (#28B681/white). S/M buttons 32px · L buttons 40px.

---

### Filter Button

Props: `filled` (bool — shows count badge) · `state` (Resting | Hover | Open | Disabled)

Button: 32px tall · px-8 · gap-4 · 4px radius · `filter_list` 16px icon.

| State | BG | Border | Overlay |
|---|---|---|---|
| Resting | white | 1px #E8E8E8 | — |
| Hover | white | 1px #E8E8E8 | interactive/primary |
| Open | white | 1px #E8E8E8 | interactive/secondary |
| Disabled | white | 1px #F5F6F8 | — |

Count badge (filled=true): 16×16px circle · tiny-bold 10px.
Resting: #E3F4EC BG / #008855 text. Disabled: #FAFAFA BG / #A7A7A7 text.

Dropdown: 300px wide · white · 4px radius · shadow s2.
- No levels: multi-select checkboxes
- L1: single-select + `chevron_right`
- Footer: "0 filters applied" caption #626262 + "Clear selection" accent link

---

### Card with Border

Props: `state` (Resting | Hover | Selected)

Container: 10px radius · 12px padding · 1px border · content slot radius 8px.

| State | BG | Border |
|---|---|---|
| Resting | white | 1px #E8E8E8 |
| Hover | white + rgba(59,59,59,0.1) overlay | 1px #E8E8E8 |
| Selected | white | 1px #28B681 |

---

### Card no Border and Image

Props: `state` (Resting | Hover | Selected) · `type` (16x9 | 4x3 | 3x2 | 21x9 | 1x1)

Structure (flex-col, gap-16px, padding 12px, radius 10px):
1. **Image area** — full width · aspect-ratio from type · 10px radius · #F4F4F4 BG placeholder
2. **Content slot** — 96px height · 8px radius

| State | Outer border | Overlay |
|---|---|---|
| Resting | none | none |
| Hover | none | rgba(59,59,59,0.1) |
| Selected | 1px #28B681 | none |

---

## 4. Navigation Components

### Primary Top Navigation Bar

Single variant. 1440×60px. BG #FAFAFA. px-12. flex-row. justify-between.

| Zone | Content |
|---|---|
| LEFT | Dig One Logo (px-8 py-6 r-4) + `menu_open` collapse button (32×32px) |
| CENTER | Search input: white · 1px #E8E8E8 · 32px tall · 708px wide · `search` icon + placeholder |
| RIGHT | Research Assistant button: white · 1px #E8E8E8 · 32px · `auto_awesome` 16px + label button-xs |

**Collapse states:** Expanded → `menu_open` icon. Collapsed → `menu` icon (hamburger only).

---

### Primary Side Navigation Bar

Props: `items` = "2" | "6". Width: 224px. BG #FAFAFA. py-8px. px-12px. flex-col. justify-between.

**Zone 1 — Account Switcher (top):**
50px · white · 8px radius · p-8px · justify-between.
Left (160px): org name tiny 10px + space name caption-bold 12px (both truncated).
Right: `arrow_drop_down` 16px.
States: Resting (no overlay) → Hover (interactive/primary) → Open (interactive/secondary).

**Zone 2 — Nav Items:**
flex-col gap-8px, 16px gap below switcher.
Each row: 200×35px · px-8 py-7 · 4px radius · 20×20px icon + body-s 14px Regular label.

| State | BG | Text/Icon |
|---|---|---|
| Resting | transparent | #626262 |
| Resting Hover | transparent + interactive/primary | #626262 |
| Active | rgba(59,59,59,0.07) | #3B3B3B |
| Active Hover | rgba(59,59,59,0.07) + interactive/primary | #3B3B3B |

Known nav icons: `insert_drive_file` (Projects) · `assignment` (Templates) · `stacked_line_chart`.
Expandable rows: `arrow_drop_down` on right · sub-items with indent.

**Zone 3 — Settings (bottom):**
40px · px-8 py-8 · 4px radius · justify-between.
Left: 24px circle avatar (#FF4610 BG, 2px white ring) + "Settings" body-s 14px.
Right: `arrow_right` 16px.
States: Resting → Hover (interactive/primary) → Pressed (interactive/secondary).

---

### Secondary Top Navigation Bar

7 type variants. Container: full-width × 50px. White BG. border-bottom 1px #E8E8E8. px-16 py-6. justify-between.

**InfoBar sub-component** (LEFT zone, 292px):
32×32px emoji container (4px radius, #E3F4EC BG) + H4 study name (truncated).

**SurveyTabs sub-component** (CENTER, Survey type only):
Each tab: 36px tall · 4px radius · py-9px · caption-bold 12px.
Survey tab: 133px wide · status circle (16px) + label.
Storyteller tab: hug · text + number badge (rgba(59,59,59,0.07) BG, 10px count).

| Tab state | BG | Text |
|---|---|---|
| Resting | white | #626262 |
| Hover | white | #008855 |
| Active | #E3F4EC | #008855 |

**7 Layout types:**

| Type | LEFT | CENTER | RIGHT |
|---|---|---|---|
| Survey | InfoBar | SurveyTabs (Create/Launch/Report/Storyteller) | `play_circle` + `file_present` icon btns |
| Story | `chevron_left` + `menu` | spacer | Story action buttons |
| Survey Preview | `chevron_left` + study name | empty | action buttons |
| Story Preview | `chevron_left` + study name | empty | action buttons |
| Social Report | InfoBar | empty | Export btn + Share btn (#715FF2 purple) |
| Manage Template | back nav | template name | action buttons |
| Settings | empty | "Settings" H4 centered | empty |

---

## 5. Full Page Layout — Navigation Screens

**Viewport:** 1440×1024px. BG `#FAFAFA`. Prop: `sideBar` = Collapsed | Expanded.

```
App (flex-col, 100vh)
├── Primary Top Nav Bar          (60px, full width)
└── Content Row                  (flex-1, pb-8px px-8px)
    ├── [Collapsed] flex-col:
    │   └── Question area        (flex-1, white, r-16, overflow-hidden)
    │       ├── Secondary Top Nav Bar  (50px, border-bottom)
    │       └── Content slot     (flex-1, scrollable)
    └── [Expanded] flex-row, gap-10px:
        ├── Primary Side Nav Bar (224px, shrink-0)
        └── Question area        (flex-1, white, r-16, overflow-hidden)
            ├── Secondary Top Nav Bar  (50px, border-bottom)
            └── Content slot     (flex-1, scrollable)
```

**Key dimensions:**
- Content Row gutter: 8px left + 8px right + 8px bottom
- Collapsed question area width: 1440 - 16 = **1424px**
- Expanded question area width: 1424 - 224 - 10 = **1190px**

---

## 6. Common Patterns & Quick Reference

### Interactive overlay system (used everywhere)
```css
/* Hover */   background: rgba(59,59,59,0.07);   /* interactive/primary */
/* Pressed */ background: rgba(59,59,59,0.10);   /* interactive/secondary */
/* Open */    background: rgba(59,59,59,0.12);   /* interactive/tertiary */
```

### Standard icon button
```
32×32px · 4px radius · 16px icon · transparent BG
Hover: rgba(59,59,59,0.07) BG
```

### Green accent button (most common CTA)
```
Height: 32px · px-12 (or px-8 icon + px-12 text) · 4px radius
BG: #28B681 · Text: white · Font: button-xs 12px SemiBold
Hover: #008855 · Active: #005832
```

### Status badge pattern (for Study status)
```
Draft:      #F4F4F4 BG / #626262 text
Generating: #E3F4EC BG / #008855 text + pulsing dot
Stopped:    #FFEAED BG / #FF3C41 text
Complete:   #28B681 BG / white text
```

### Study type badge
```
Study:         #E3F4EC BG / #008855 text
Social report: #EDE9FE BG / #5B21B6 text
```

### Scrollable carousel track
```css
display: flex; gap: 16px; overflow-x: auto;
scroll-snap-type: x mandatory; scrollbar-width: none;
/* Each card: scroll-snap-align: start; flex-shrink: 0; */
```

### Border radius reference
```
xxs = 2px   (tags, checkboxes)
xs  = 4px   (buttons, inputs, nav items, most UI)
s   = 8px   (account switcher, avatars M)
m   = 10px  (cards, modals, AI prompt)
l   = 16px  (question area / page card)
circle = 999px (avatars round, badges)
```

### Figma component library key nodes
```
Component library file: 3oBPdE8wtDOSHC68sX2K4q
Logos page:             422:324
Buttons:                422:323
Toggle:                 3749:1161
Checkbox:               3749:1159
Radio:                  3749:1160
Inputs:                 3802:1718
Dropdown:               3802:1909
Date Picker:            3802:1823
Pagination:             3802:1610
Pills:                  13766:5925
Tabs:                   13764:15550
Tags:                   15329:21547
Avatar:                 16415:24087
AI Badge:               13898:6405
AI Disclaimer:          13898:6406
AI Improve Button:      13979:14662
AI Improve Prompt:      13957:7745
AI Improve Confirm:     13884:12740
Modal:                  16426:9101
Filter Button:          16383:17111
Card with Border:       15882:9590
Card no Border+Image:   15884:2573
Primary Top Nav:        15798:11965
Primary Side Nav:       15798:12066
Secondary Top Nav:      15813:15985
Navigation Screens:     15832:36005
```
