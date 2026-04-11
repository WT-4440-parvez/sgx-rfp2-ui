# SGX RFP2 - Turborepo Monorepo

A high-performance Turborepo monorepo for SGX RFP2 with multiple Next.js applications.

## Project Structure

```
sgx-rfp2/
├── apps/
│   ├── host/              (Port 5000)
│   ├── backtesting/       (Port 5001)
│   ├── rebalancing/       (Port 5002)
│   └── index-onboarding/  (Port 5003)
├── packages/
│   ├── ui/                (Shared UI components)
│   └── config/            (Shared configuration)
├── package.json           (Root workspace)
├── turbo.json             (Turbo pipeline configuration)
└── tsconfig.json          (Root TypeScript config)
```

## Technologies

- **Turborepo**: ^2.3.0
- **Next.js**: ^14.2.35
- **React**: 18.2.0
- **TypeScript**: 5.3.3
- **TailwindCSS**: 4.2.2 (v4 CSS-first, no JS config required)
- **@tailwindcss/postcss**: ^4.2.2
- **PostCSS**: 8.5.6

## Getting Started

### Installation

```bash
npm install
```

### Development

Run all apps in parallel:

```bash
npm run dev
```

This will start all applications:
- Host: http://localhost:5000
- Backtesting: http://localhost:5001
- Rebalancing: http://localhost:5002
- Index Onboarding: http://localhost:5003

### Build

Build all applications:

```bash
npm run build
```

### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Workspace Structure

### Apps

Each app is a standalone Next.js 14 application with:
- Independent development server (different port)
- Isolated build output
- TypeScript support
- TailwindCSS styling
- PostCSS processing

### Packages

Shared internal packages (currently as stubs):
- `@sgx/ui`: Shared UI components and utilities
- `@sgx/config`: Shared configuration and utilities

## Turbo Pipeline

### Tasks

- **dev**: Development server (no caching, interactive)
- **build**: Production build (caches .next output)
- **lint**: Code linting
- **type-check**: TypeScript type checking

### Dependencies

The `build` task depends on `^build` from all dependencies to ensure proper build ordering.

## Running Individual Apps

To run a specific app:

```bash
# Host app
npm --workspace=@sgx/host run dev

# Backtesting app
npm --workspace=@sgx/backtesting run dev

# Rebalancing app
npm --workspace=@sgx/rebalancing run dev

# Index Onboarding app
npm --workspace=@sgx/index-onboarding run dev
```

## Notes

- All apps run independently with no module federation
- No shared packages are currently being imported
- Each app maintains its own dependencies and configuration
- Ready for future integration and module federation setup
