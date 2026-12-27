# CompanyBrief Design System Reference

## Overview

CompanyBrief UI uses a professional minimalist design system based on the reference CompanyBrief Careers webpage. This document serves as a reference for maintaining visual consistency.

---

## Color Palette

### Primary Colors

| Color | Hex | Usage | Tailwind |
|-------|-----|-------|----------|
| **Purple** | #A65BB5 | Active states, buttons, primary accent | `primary-600` |
| **Purple Hover** | #91499F | Hover state for purple elements | `primary-700` |
| **Light Purple** | #F5ECF7 | Light backgrounds, hover states | `primary-50` |

### Neutral Colors

| Color | Hex | Usage | Tailwind |
|-------|-----|-------|----------|
| **Page Background** | #FAFAFA | Main page background | `page` |
| **Card Background** | #FFFFFF | Cards, modals, containers | `card` |
| **Primary Text** | #243447 | Headings, body text | `text-primary` |
| **Secondary Text** | #73777F | Descriptions, labels | `text-secondary` |
| **Border** | #E5E5E5 | Card borders, dividers | `border` |

### Status Colors

| Status | Hex | Background | Usage | Tailwind |
|--------|-----|-----------|-------|----------|
| **Success/Green** | #23845B | #EAF6EF | Positive metrics | `success-600` / `success-50` |
| **Warning/Amber** | #B77932 | #FFF5EA | Cautions, gaps | `warning-600` / `warning-50` |
| **Critical/Red** | #C74747 | #FCEEEE | Negatives, errors | `critical-600` / `critical-50` |

---

## Typography

### Font Family
- **Font**: System font stack (Tailwind default)
- **No serifs**: Clean, modern appearance
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif

### Font Weights & Sizes

| Element | Weight | Size | Tailwind |
|---------|--------|------|----------|
| **Large Heading** | 700 (bold) | 2xl-3xl | `font-bold text-2xl` / `text-3xl` |
| **Section Heading** | 700 (bold) | xl-2xl | `font-bold text-xl` / `text-2xl` |
| **Card Heading** | 600 (semibold) | lg | `font-semibold text-lg` |
| **Button Text** | 600 (semibold) | base | `font-semibold` |
| **Body Text** | 400 (regular) | base | (default) |
| **Secondary Text** | 400 (regular) | sm | `text-sm` |
| **Small Labels** | 600 (semibold) | xs | `font-semibold text-xs` |

### Text Colors

```tailwind
/* Primary headings */
class="text-text-primary font-bold"

/* Secondary text */
class="text-text-secondary"

/* Status-specific text */
class="text-success-600"      /* Green */
class="text-warning-600"      /* Amber */
class="text-critical-600"     /* Red */
class="text-primary-600"      /* Purple */
```

---

## Spacing System

### Design Tokens

```tailwind
/* Section spacing */
space-y-8          /* Between major sections */
space-y-6          /* Between subsections */
space-y-4          /* Between components */
space-y-3          /* Between smaller items */

/* Padding */
p-8                /* Large cards, sections */
p-6                /* Standard cards */
p-4                /* Medium containers */
p-3                /* Small elements */
```

### Commonly Used Patterns

```html
<!-- Section spacing -->
<div class="space-y-8">
  <section>...</section>
  <section>...</section>
</div>

<!-- Card padding -->
<div class="bg-card border border-border rounded-card p-6 shadow-card">
  ...
</div>

<!-- Grid with gap -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  ...
</div>
```

---

## Borders & Shadows

### Borders

| Type | Tailwind | Usage |
|------|----------|-------|
| **Card Border** | `border border-border` | Standard card border |
| **No Border** | (omitted) | Borderless cards (use shadow only) |
| **Active Border** | `border border-primary-600` | Active/selected state |

### Shadows

| Type | Tailwind | Usage |
|------|----------|-------|
| **Card Shadow** | `shadow-card` | Subtle depth (0 1px 3px) |
| **Hover Shadow** | `shadow-card-hover` | On hover (0 4px 6px) |
| **Modal Shadow** | `shadow-2xl` | Modal/dropdown |

### Rounded Corners

| Type | Tailwind | Usage |
|------|----------|-------|
| **Card Border Radius** | `rounded-card` | Card elements (0.75rem) |
| **Button Border Radius** | `rounded-button` | Buttons, inputs (0.5rem) |

---

## Common Components

### Buttons

```html
<!-- Primary Button (Purple) -->
<button class="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-button transition-colors shadow-card">
  Action
</button>

<!-- Secondary Button (Neutral) -->
<button class="px-4 py-2 bg-border hover:bg-border text-text-primary font-semibold rounded-button transition-colors">
  Close
</button>
```

### Cards

```html
<!-- Standard Card -->
<div class="bg-card border border-border rounded-card shadow-card p-6">
  <h3 class="text-lg font-bold text-text-primary mb-4">Title</h3>
  <p class="text-text-secondary">Content</p>
</div>

<!-- Status Card (Success) -->
<div class="bg-success-50 border border-border rounded-card shadow-card p-6">
  <h3 class="text-lg font-bold text-success-600 mb-4">Success</h3>
  <p class="text-text-primary">Content</p>
</div>

<!-- Status Card (Warning) -->
<div class="bg-warning-50 border border-border rounded-card shadow-card p-6">
  <h3 class="text-lg font-bold text-warning-600 mb-4">Warning</h3>
  <p class="text-text-primary">Content</p>
</div>

<!-- Status Card (Critical) -->
<div class="bg-critical-50 border border-border rounded-card shadow-card p-6">
  <h3 class="text-lg font-bold text-critical-600 mb-4">Critical</h3>
  <p class="text-text-primary">Content</p>
</div>
```

### Metric Cards

```html
<!-- With Icon -->
<div class="border rounded-card p-6 shadow-card bg-success-50 border-border">
  <div class="flex items-start gap-4">
    <div class="p-3 rounded-button bg-success-50 flex-shrink-0">
      <Icon class="w-6 h-6 text-success-600" />
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-text-secondary mb-1">Label</p>
      <p class="text-3xl font-bold text-success-600">Value</p>
      <p class="text-sm text-text-secondary mt-2">Description</p>
    </div>
  </div>
</div>
```

### Tabs

```html
<!-- Active Tab -->
<button class="flex items-center gap-2 px-6 py-4 font-medium border-b-2 border-primary-600 text-primary-600 bg-primary-50">
  <Icon class="w-5 h-5" />
  <span>Tab Label</span>
</button>

<!-- Inactive Tab -->
<button class="flex items-center gap-2 px-6 py-4 font-medium border-b-2 border-transparent text-text-secondary hover:text-text-primary bg-transparent">
  <Icon class="w-5 h-5" />
  <span>Tab Label</span>
</button>
```

### Forms & Inputs

```html
<!-- Select / Input -->
<select class="w-full px-4 py-2 border border-border rounded-button focus:outline-none focus:ring-2 focus:ring-primary-600 bg-card text-text-primary">
  <option>Choose...</option>
</select>

<!-- Text Input -->
<input 
  type="text" 
  placeholder="Enter text" 
  class="w-full px-4 py-2 border border-border rounded-button focus:outline-none focus:ring-2 focus:ring-primary-600 bg-card text-text-primary"
/>
```

---

## Layout Patterns

### Page Layout

```html
<div class="min-h-screen bg-page">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <!-- Header -->
    <header class="mb-12">
      <h1 class="text-4xl sm:text-5xl font-bold text-text-primary mb-2">Title</h1>
      <p class="text-text-secondary text-lg">Subtitle</p>
    </header>

    <!-- Main Content -->
    <main class="space-y-8">
      <section class="bg-card border border-border rounded-card shadow-card p-8">
        ...
      </section>
    </main>

    <!-- Footer -->
    <footer class="mt-12 pt-8 border-t border-border">
      <p class="text-center text-sm text-text-secondary">Footer text</p>
    </footer>
  </div>
</div>
```

### Grid Layout

```html
<!-- 1 column on mobile, 2-3 on larger screens -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>...</div>
  <div>...</div>
  <div>...</div>
</div>
```

### Flex Layout

```html
<!-- Horizontal flex with gap -->
<div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
  <div>Content 1</div>
  <div>Content 2</div>
</div>
```

---

## Responsive Design

### Breakpoints Used

| Breakpoint | Size | Tailwind | Usage |
|------------|------|----------|-------|
| Mobile | 375px-430px | (none) | Default styles |
| Tablet | 768px | `sm:`, `md:` | Larger screens |
| Laptop | 1024px-1366px | `lg:` | Desktop |
| Desktop | 1920px+ | `xl:` | Full width |

### Common Responsive Patterns

```html
<!-- Hide on mobile, show on larger screens -->
<span class="hidden sm:inline">Desktop Text</span>

<!-- Different font sizes per breakpoint -->
<h1 class="text-3xl sm:text-4xl lg:text-5xl">Responsive Heading</h1>

<!-- Different grid columns per breakpoint -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  ...
</div>

<!-- Responsive padding -->
<div class="px-4 sm:px-6 lg:px-8">
  Content with responsive padding
</div>
```

---

## Color Usage Rules

### When to Use Each Color

**Purple (#A65BB5)**
- Active tab indicator
- Primary buttons
- Interactive elements
- Links
- Icon accents
- Primary headings (optional)

**Dark Navy (#243447)**
- All body text
- Headings
- Labels
- Primary information

**Mid-Grey (#73777F)**
- Secondary text
- Descriptions
- Placeholder text
- Muted information

**Light Grey (#E5E5E5)**
- Card borders
- Divider lines
- Subtle separators

**White (#FFFFFF)**
- Card backgrounds
- Modal backgrounds
- Input fields
- Primary content areas

**Off-White (#FAFAFA)**
- Page background
- Large sections
- Subtle background contrast

**Green (#23845B)**
- Positive metrics
- Success states
- Profit values
- Primary filings

**Amber (#B77932)**
- Warning states
- Data gaps
- Caution indicators

**Red (#C74747)**
- Negative values
- Loss indicators
- Critical issues
- Error states

---

## Maintenance Guidelines

### When to Update the Design System

1. **Color Changes**: Update in `tailwind.config.js`
2. **Typography**: Update font weights/sizes in Tailwind config
3. **Spacing**: Modify spacing tokens in config
4. **Shadows**: Update shadow definitions in config
5. **Border Radius**: Change radius values in config

### How to Maintain Consistency

1. Use predefined colors from the palette
2. Use design tokens for spacing (don't use arbitrary values)
3. Use consistent shadow levels (card, hover, modal)
4. Maintain whitespace patterns
5. Follow typography hierarchy
6. Use Tailwind classes (no inline styles)
7. Test responsive breakpoints

### Common Mistakes to Avoid

❌ **Don't**: Use arbitrary colors like `text-blue-500`, `bg-red-100`
✅ **Do**: Use palette colors like `text-primary-600`, `bg-warning-50`

❌ **Don't**: Use hardcoded px values like `p-7`, `m-13`
✅ **Do**: Use Tailwind scale like `p-6`, `m-4`

❌ **Don't**: Mix shadow systems like `shadow-lg` with custom `shadow-card`
✅ **Do**: Use consistent shadow tokens throughout

❌ **Don't**: Create new rounded corner values
✅ **Do**: Use `rounded-card` or `rounded-button`

❌ **Don't**: Use inline styles for complex styling
✅ **Do**: Use Tailwind class composition

---

## Examples

### Example: Creating a New Page

```tsx
export function NewPage() {
  return (
    <div className="bg-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <section className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-2">
            Page Title
          </h1>
          <p className="text-text-secondary text-lg">
            Page subtitle or description
          </p>
        </section>

        {/* Main Content */}
        <section className="space-y-6">
          {/* Card */}
          <div className="bg-card border border-border rounded-card shadow-card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Section Title
            </h2>
            <p className="text-text-secondary">Section content goes here</p>
          </div>

          {/* Status Card */}
          <div className="bg-success-50 border border-border rounded-card shadow-card p-6">
            <h3 className="text-lg font-bold text-success-600 mb-2">
              Success Heading
            </h3>
            <p className="text-text-primary">Success message content</p>
          </div>
        </section>
      </div>
    </div>
  );
}
```

---

## Resources

- **Tailwind Config**: `tailwind.config.js`
- **Global Styles**: `src/index.css`
- **Components Reference**: `src/components/`
- **Pages Reference**: `src/pages/`

---

## Support

For design questions or updates, refer to:
1. This document (Design System)
2. Component implementations in `src/components/`
3. `tailwind.config.js` for color/token definitions
4. UI Redesign Summary (`UI_REDESIGN_SUMMARY.md`)

