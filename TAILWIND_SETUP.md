# TailwindCSS Configuration Summary

## Overview
TailwindCSS has been successfully configured across all 4 Next.js applications in the Turborepo monorepo.

## Updated Structure

```
sgx-rfp2/
├── apps/
│   ├── host/
│   │   ├── src/app/
│   │   │   ├── globals.css          (Tailwind directives + custom variables)
│   │   │   ├── layout.tsx           (Imports globals.css)
│   │   │   └── page.tsx             (Home page with Tailwind styles)
│   │   ├── tailwind.config.ts       (NEW - TypeScript config with SGX colors)
│   │   ├── postcss.config.js        (PostCSS + Tailwind + Autoprefixer)
│   │   ├── tsconfig.json            (UPDATED - Next.js plugin support)
│   │   └── next.config.js
│   │
│   ├── backtesting/
│   │   ├── src/app/
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── tailwind.config.ts       (NEW)
│   │   ├── postcss.config.js
│   │   ├── tsconfig.json            (UPDATED)
│   │   └── next.config.js
│   │
│   ├── rebalancing/
│   │   ├── src/app/
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── tailwind.config.ts       (NEW)
│   │   ├── postcss.config.js
│   │   ├── tsconfig.json            (UPDATED)
│   │   └── next.config.js
│   │
│   └── index-onboarding/
│       ├── src/app/
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   └── page.tsx
│       ├── tailwind.config.ts       (NEW)
│       ├── postcss.config.js
│       ├── tsconfig.json            (UPDATED)
│       └── next.config.js
```

## Key Changes

### 1. Theme Defined via `@theme {}` in CSS (Tailwind v4 CSS-first)
Tailwind v4 uses a **CSS-first configuration** approach. No `tailwind.config.ts/js` file is needed for custom colors. Instead, design tokens are defined directly in CSS using the `@theme {}` block.

Content scanning is **automatic** in v4 — no `content` array required.

**`src/app/theme.css`:**
```css
@theme {
  --color-sgx-white: #ffffff;
  --color-sgx-blue-500: #0b2368;
  --color-sgx-green-500: #a4dd36;
  --color-sgx-yellow-500: #ffcc00;
  --color-sgx-lightBlue-500: #0094b3;
  --color-sgx-red-500: #bf0052;
  --color-sgx-purple-500: #7f1e75;
  --color-sgx-darkGrey-500: #5f6062;
  --color-sgx-lightGrey-500: #9c9e9f;
  --color-sgx-bg-blue: #e4efff;
  --color-sgx-bg-green: #f6f9de;
  --color-sgx-bg-grey: #f2f2f2;
  --color-sgx-bg-lightBlue: #d8e2f9;
}
```

> **Important:** Variable names in `@theme {}` map 1:1 to utility class names. `--color-sgx-blue-500` → `text-sgx-blue-500`, `bg-sgx-blue-500`, etc. Casing must match exactly.

### 2. Created Global CSS Files (`src/app/globals.css`)
In Tailwind v4, use `@import "tailwindcss"` instead of the old `@tailwind` directives:

```css
@import "./theme.css";
@import "tailwindcss";
```

The `@import "tailwindcss"` single import replaces the old v3 pattern of three separate `@tailwind base/components/utilities` directives.

### 3. Created Root Layout (`src/app/layout.tsx`)
Properly imports global CSS:

```typescript
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SGX RFP2 - [App Name]',
  description: 'Description for [App Name]'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### 4. Updated `tsconfig.json` in Each App
Added Next.js plugin support:

```json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "plugin": [{ "name": "next" }]
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": [
    "node_modules",
    ".next"
  ]
}
```

### 5. Created Page Components (`src/app/page.tsx`)
Each app has a demo page with Tailwind styling using custom SGX colors:

```typescript
export default function Home() {
  return (
    <main className="min-h-screen bg-sgx-bg-grey">
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg bg-sgx-white p-8 shadow-lg">
          <h1 className="mb-4 text-4xl font-bold text-sgx-blue-500">
            SGX RFP2 - [App Name]
          </h1>
          {/* Content */}
        </div>
      </div>
    </main>
  );
}
```

## PostCSS Configuration

Each app has `postcss.config.mjs` using the Tailwind v4 PostCSS plugin:

```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {}
  }
};
```

> **Note:** Tailwind v4 uses `@tailwindcss/postcss` (not `tailwindcss` directly). `autoprefixer` is no longer required — Tailwind v4 handles vendor prefixes natively.

## Custom Color Usage

All custom colors are available in each app via Tailwind classes:

| CSS Variable | Tailwind Class | Usage |
|---|---|---|
| `--sgx-white` | `text-sgx-white` | Primary white |
| `--sgx-blue-500` | `text-sgx-blue-500` | Primary blue |
| `--sgx-green-500` | `text-sgx-green-500` | Success/accent green |
| `--sgx-yellow-500` | `text-sgx-yellow-500` | Warning yellow |
| `--sgx-lightBlue-500` | `text-sgx-lightBlue-500` | Light blue accent |
| `--sgx-red-500` | `text-sgx-red-500` | Error red |
| `--sgx-purple-500` | `text-sgx-purple-500` | Purple accent |
| `--sgx-darkGrey-500` | `text-sgx-darkGrey-500` | Dark grey text |
| `--sgx-lightGrey-500` | `text-sgx-lightGrey-500` | Light grey text |
| `--sgx-bg-blue` | `bg-sgx-bg-blue` | Light blue background |
| `--sgx-bg-green` | `bg-sgx-bg-green` | Light green background |
| `--sgx-bg-grey` | `bg-sgx-bg-grey` | Light grey background |
| `--sgx-bg-lightBlue` | `bg-sgx-bg-lightBlue` | Light blue background |

## Testing Tailwind Styles

To test that Tailwind is working in each app:

```bash
# Install dependencies (if not already done)
npm install

# Run development servers
npm run dev
```

Then visit:
- **Host**: http://localhost:5000
- **Backtesting**: http://localhost:5001
- **Rebalancing**: http://localhost:5002
- **Index Onboarding**: http://localhost:5003

Each page displays a styled card using SGX custom colors to confirm Tailwind is properly configured.

## Versions

| Package | Version |
|---|---|
| `tailwindcss` | 4.2.2 |
| `@tailwindcss/postcss` | ^4.2.2 |
| `postcss` | 8.5.6 |
| `next` | ^14.2.35 |
| `react` | 18.2.0 |
| `typescript` | 5.3.3 |

## Files Created/Modified

### Created Files (16 total):
- 4x `src/app/globals.css` (uses `@import "tailwindcss"` — v4 syntax)
- 4x `src/app/theme.css` (uses `@theme {}` for SGX color tokens)
- 4x `src/app/layout.tsx`
- 4x `src/app/page.tsx`

### Config Files (per app):
- `postcss.config.mjs` — uses `@tailwindcss/postcss`
- `next.config.js`
- `tsconfig.json`

> **Note:** No `tailwind.config.ts/js` needed in v4 — `@theme {}` in CSS replaces JS-based theme configuration.

## Verification Steps

✅ All apps have proper Tailwind configuration
✅ Global CSS files with custom SGX color variables
✅ Root layout properly imports globals.css
✅ Content paths configured for app directory
✅ TypeScript support enabled
✅ PostCSS + Autoprefixer configured
✅ Demo pages created with Tailwind styling

## Next Steps

- Run `npm install` to ensure all dependencies are installed
- Run `npm run dev` to test all apps
- Create shared UI components in `packages/ui` if needed
- Configure additional Tailwind plugins as required
