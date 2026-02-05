# Olon - AI Marketing Agency Website

## Overview

Olon (أولون) is an Arabic-language marketing agency website built as a full-stack TypeScript application. The project showcases an AI-powered digital marketing agency based in Saudi Arabia, featuring a premium dark theme design with RTL (right-to-left) support for Arabic content. The application includes a portfolio showcase, services listing, and contact form functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Icons**: Lucide React icon library
- **Build Tool**: Vite with HMR support

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/` (Home, Portfolio, Contact, NotFound)
- Reusable components in `client/src/components/`
- Custom hooks in `client/src/hooks/` for data fetching
- UI primitives in `client/src/components/ui/`

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts`
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod schemas with drizzle-zod integration

The backend uses a storage abstraction pattern (`server/storage.ts`) to separate data access from route handlers. Routes are centralized in `server/routes.ts` with type-safe API definitions shared between frontend and backend.

### Data Layer
- **Database**: PostgreSQL
- **Schema Location**: `shared/schema.ts`
- **Tables**: 
  - `services` - Marketing services offered
  - `projects` - Portfolio projects with images
  - `messages` - Contact form submissions

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts` - Database table definitions and Zod validation schemas
- `routes.ts` - API route definitions with input/output type specifications

### Build System
- Development: Vite dev server with Express middleware
- Production: esbuild bundles server code, Vite builds client assets
- Output: `dist/` directory with `index.cjs` and `public/` folder

## External Dependencies

### Database
- PostgreSQL via `pg` driver
- Connection string from `DATABASE_URL` environment variable
- Schema migrations managed through Drizzle Kit (`npm run db:push`)

### UI/Styling
- Google Fonts (IBM Plex Sans Arabic) for Arabic typography
- Tailwind CSS with custom design tokens for premium dark theme
- Radix UI primitives for accessible component foundations

### Development Tools
- Replit-specific plugins for error overlay, cartographer, and dev banner
- TypeScript with strict mode enabled
- Path aliases configured: `@/` for client, `@shared/` for shared code