# Orka File Service UI

Frontend for Orka File Service — a file explorer interface built with React, TypeScript, and Vite.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Radix UI + shadcn/ui components
- Zustand (state management)
- Axios (API client)
- React Router

## Getting Started

### Prerequisites

- Node.js 18+ or Bun

### Setup

```bash
# Install dependencies
npm install
# or
bun install

# Start dev server
npm run dev
```

### Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start dev server         |
| `npm run build` | Type-check and build     |
| `npm run lint`  | Run ESLint               |
| `npm run preview` | Preview production build |

## Project Structure

```
src/
├── components/
│   ├── explorer/     # File explorer views (grid, list)
│   ├── header/       # App header, breadcrumb, search, sort
│   ├── sidebar/      # Sidebar navigation
│   ├── contextMenu/  # Right-click context menus
│   └── ui/           # shadcn/ui primitives
├── hooks/            # Custom React hooks
├── interfaces/       # TypeScript interfaces
└── store/            # Zustand store slices
```
