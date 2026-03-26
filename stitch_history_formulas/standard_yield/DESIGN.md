# Design System Document: Financial Precision & Tonal Depth

## 1. Overview & Creative North Star
**Creative North Star: "The Architectural Ledger"**

This design system moves away from the "app-like" clutter of standard fintech tools and embraces the high-end editorial feel of a premium financial broadsheet. It is built on the principle of **Architectural Ledgering**: using rigorous mathematical spacing, intentional asymmetry, and tonal layering to organize complex CFA-level data.

Instead of relying on boxes and lines to separate ideas, we use "white space as structure." By breaking the rigid, centered grid in favor of purposeful left-aligned compositions and overlapping data layers, we create an environment that feels authoritative, sophisticated, and modern. The experience should feel less like a calculator and more like a high-performance instrument.

---

## 2. Colors & Surface Logic

The palette is rooted in deep, scholarly blues (`primary: #001641`) and technical greys. 

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. Boundaries must be defined solely through background color shifts. For example, a calculator input section using `surface-container-low` should sit directly on a `surface` background. The transition between these two hex codes provides enough contrast for the eye without creating visual "noise."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the surface-container tiers to create organic depth:
*   **Base Level:** `surface` (#f7f9fb) for the main application background.
*   **Secondary Level:** `surface-container-low` (#f2f4f6) for large content areas or sidebar backgrounds.
*   **Tertiary Level:** `surface-container-highest` (#e0e3e5) for active workspace areas.
*   **Interaction Level:** `surface-container-lowest` (#ffffff) for the "top" layer, such as active input cards or modal surfaces, creating a natural lift.

### The "Glass & Gradient" Rule
To elevate the "Modern" aesthetic, use Glassmorphism for floating overlays (e.g., results drawers or tooltips). Apply `surface-container-lowest` at 80% opacity with a `16px` backdrop-blur. 
**Signature Texture:** Use a subtle linear gradient from `primary` (#001641) to `primary-container` (#00296b) for primary action buttons or "Results" hero headers to give them a "machined" metallic depth.

---

## 3. Typography: The Editorial Voice

We utilize a dual-font strategy to balance character with legibility.

*   **Display & Headlines (Manrope):** A geometric sans-serif that feels technical yet expansive. Use `display-lg` (3.5rem) for final calculation totals to give them "weight" and authority.
*   **Body & Labels (Inter):** The workhorse of the system. Inter’s tall x-height ensures that complex financial formulas and small-scale data remain legible even at `body-sm` (0.75rem).

**Hierarchy as Brand:** Use high-contrast scaling. Pair a `headline-lg` title with a `label-md` uppercase sub-header in `on-surface-variant` (#444650) to create an editorial, "Analyst Report" feel.

---

## 4. Elevation & Depth

We eschew traditional "drop shadows" in favor of **Tonal Layering** and **Ambient Light**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-lowest` card placed on a `surface-container-low` background creates a crisp, professional lift without a single pixel of shadow.
*   **Ambient Shadows:** If a floating element (like a complex dropdown) requires a shadow, use a large blur (32px+) at 5% opacity. The shadow color must be a tint of `primary` rather than pure black to maintain the "Deep Blue" brand soul.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility in data tables, use `outline-variant` (#c4c6d2) at **15% opacity**. It should be felt, not seen.
*   **Glassmorphism:** Use `surface-tint` (#405c9f) at very low opacities (5-10%) on glass elements to pull the background color into the foreground, making the UI feel like a singular, integrated piece of glass.

---

## 5. Components

### Input Fields & Selectors
*   **Structure:** No boxes. Use a `surface-container-high` (#e6e8ea) background with a `2px` bottom-bar in `outline` (#747781). On focus, the bottom-bar transitions to `primary`.
*   **Typography:** All user input should use `title-md` for maximum clarity.

### Buttons
*   **Primary:** Gradient of `primary` to `primary-container`. `md` (0.375rem) roundedness.
*   **Secondary:** `surface-container-highest` background with `on-surface` text. No border.
*   **Tertiary:** Ghost style. Use `label-md` in `primary` with `1.5` (0.3rem) horizontal padding.

### Data Cards & Lists
*   **Forbid Dividers:** Do not use lines to separate list items. Use the **Spacing Scale** `5` (1.1rem) to create clear "islands" of information, or alternating tonal shifts between `surface-container-low` and `surface-container-high`.
*   **Chips:** Use `secondary-container` (#cbe7f5) for "Selected" states. They should be `full` rounded (pill shape) to contrast against the architectural `md` corners of the rest of the UI.

### Financial Results Hero (Context Specific)
A specialized component for the final CFA output. Use `primary-container` (#00296b) as the background with `primary-fixed` (#dae2ff) typography. This high-contrast "Inverted" block acts as the definitive anchor of the page.

---

## 6. Do's and Don'ts

### Do
*   **DO** use asymmetrical layouts (e.g., 60/40 splits) to create a sophisticated, custom-designed feel.
*   **DO** use `secondary` (#48626e) for explanatory text to create a clear visual distinction from primary data.
*   **DO** embrace "Breathing Room." Use spacing token `10` (2.25rem) between major functional groups.

### Don't
*   **DON'T** use `error` (#ba1a1a) for anything other than critical calculation failures. Use `tertiary` (#001c21) for warnings to maintain the professional "Deep Blue" atmosphere.
*   **DON'T** use 100% black text. Always use `on-surface` (#191c1e) to ensure the typography feels integrated into the color palette.
*   **DON'T** use standard "Material Design" cards with heavy shadows. If it looks like a template, it has failed.