# Overview

This is a full-stack portfolio management application built with React/TypeScript frontend and Express.js backend. The application allows users to create, edit, and share professional portfolios with user information, work experiences, and achievements. It features a dual-mode interface (edit/view) with a responsive design using Tailwind CSS and shadcn/ui components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development/build tooling
- **Routing**: Wouter for client-side routing with dedicated routes for portfolio editing (`/`) and sharing (`/share/:userId`)
- **State Management**: TanStack Query (React Query) for server state management with aggressive caching
- **UI Framework**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS styling
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Design System**: Dark theme with custom CSS variables, Inter font family, and responsive design patterns

## Backend Architecture
- **Framework**: Express.js with TypeScript in ESM module format
- **API Pattern**: RESTful API with CRUD operations for user information, experiences, and achievements
- **Storage Layer**: Abstracted storage interface with in-memory implementation (MemStorage) for development
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Error Handling**: Centralized error middleware with structured JSON responses

## Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Database**: PostgreSQL (configured but using in-memory storage in current implementation)
- **Schema Design**: Three main entities - user information, experiences, and achievements with JSON fields for complex data
- **Migration System**: Drizzle Kit for database schema migrations

## Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Basic session configuration present but not actively used
- **Access Control**: Open access to all portfolio data

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL) configured via DATABASE_URL
- **Development Tools**: Replit-specific plugins for development environment integration
- **Build Tools**: esbuild for server bundling, Vite for client bundling
- **UI Dependencies**: Extensive Radix UI component collection for accessible UI primitives
- **Utility Libraries**: date-fns for date handling, clsx/tailwind-merge for conditional styling

## Key Design Patterns
- **Component Architecture**: Modular component structure with separation between UI components and business logic
- **Data Flow**: Unidirectional data flow with React Query managing server state synchronization
- **Error Boundaries**: Toast notifications for user feedback on operations
- **Responsive Design**: Mobile-first approach with collapsible sidebar and adaptive layouts
- **Type Safety**: End-to-end TypeScript with shared schemas ensuring type consistency across the stack