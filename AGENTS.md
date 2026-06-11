# Agent Guide for Portfolio Next.js Project

## Development Workflow

### Quick Start
```bash
npm run dev
```

### Build & Deploy
```bash
npm run build    # Build for production
npm run start    # Start production server
```

### Code Quality
```bash
npm run lint     # Run ESLint
```

## Project Structure

**Entry Points:**
- `src/app/page.tsx` - Main portfolio page
- `src/app/layout.tsx` - Root layout with metadata
- `src/app/api/chat/route.ts` - Chat API endpoint

**Component Organization:**
- `src/components/` - Feature components (hero_section, skills, navbar)
- `src/components/ui/` - Base UI components (3d-card, background-beams, etc.)
- `src/content/projects/` - Project documentation (MDX files)
- `src/lib/` - Library code (github.ts, mdx.ts, seo.ts)
- `src/utils/` - Utility functions

## Framework & Tooling

**Next.js:** 16.2.7 (App Router)
**React:** 19.2.4
**TypeScript:** Configured with strict mode
**Styling:** Tailwind CSS + custom animations
**State Management:** React context/hooks
**Animations:** Framer Motion
**Particles:** @tsparticles

**Config Files:**
- `next.config.ts` - Next.js configuration
- `eslint.config.mjs` - ESLint with Next.js presets
- `tsconfig.json` - TypeScript configuration

## Key Conventions

**File Naming:** snake_case for components (hero_section, background_beams)
**Imports:** `@/` alias for src directory
**Styling:** Tailwind classes with custom CSS
**API Routes:** `app/api/chat/route.ts` pattern

**Component Patterns:**
- Most components are client components ("use client")
- UI components in `src/components/ui/` are shared
- Feature components in `src/components/` are page-specific

## Content Management

**Projects:** Stored as MDX files in `src/content/projects/`
**Resume:** `src/data/resume.ts` (TypeScript) and PDF

## Testing

No test suite currently exists. Manual testing recommended for:
- Component functionality
- API endpoint responses
- Build verification
