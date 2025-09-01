# StoryConnect - Family Storytelling Platform

## Overview

StoryConnect is a full-stack web application that connects families through the power of storytelling. The platform allows users to send children's books to family members (grandparents, aunts, uncles, etc.), who can then record themselves reading the books aloud. These recordings are stored in a private family library, creating a treasure trove of voices and memories that children can access for bedtime stories and quiet moments.

The application focuses on bridging generational gaps by enabling distant family members to participate in children's bedtime routines through personalized story recordings, preserving family voices and creating lasting memories.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in a Single Page Application (SPA) architecture
- **Routing**: Wouter for lightweight client-side routing with conditional rendering based on authentication state
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Authentication**: Replit Auth integration using OpenID Connect with Passport.js
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple
- **File Handling**: Multer middleware for multipart form data and file uploads (audio recordings)
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Error Handling**: Centralized error handling middleware with structured error responses

### Database Architecture
- **Primary Database**: PostgreSQL with connection pooling via Neon serverless
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Design**: 
  - Users table (mandatory for Replit Auth)
  - Sessions table (mandatory for Replit Auth) 
  - Family members with relationship tracking
  - Books catalog with metadata (title, author, age range, genre)
  - Book requests linking users to books and family members
  - Recordings storing audio files and metadata
- **Migration Strategy**: Drizzle Kit for schema migrations with push-based deployment

### Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect for seamless integration in Replit environment
- **Session Strategy**: Server-side sessions stored in PostgreSQL with 7-day TTL
- **Security**: HTTP-only cookies, CSRF protection, and secure session configuration
- **User Management**: Automatic user creation/update on login with profile information sync

### File Storage Strategy
- **Audio Storage**: Local file system with configurable upload limits (100MB max)
- **Upload Handling**: Multer with temporary storage and file validation
- **File Organization**: Structured directory approach for audio recordings
- **Future Considerations**: Cloud storage migration path available for production scaling

### Development Environment
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Hot Reload**: Vite dev server with Express middleware integration
- **Development Tooling**: TypeScript checking, ESLint configuration, and Replit-specific plugins
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

### Deployment Architecture
- **Build Process**: 
  - Frontend: Vite build outputting to dist/public
  - Backend: ESBuild bundling Node.js server to dist/
- **Production Setup**: Single Node.js process serving both API and static files
- **Environment Variables**: Database URL, session secrets, and authentication configuration
- **Platform Integration**: Replit-optimized with development banner and runtime error overlay

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL database with WebSocket support for real-time features
- **Replit Auth**: Authentication service providing OpenID Connect integration

### UI and Styling
- **Radix UI**: Comprehensive component library providing accessible primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **FontAwesome**: Additional icon support for specific UI elements

### Development and Build Tools
- **Vite**: Frontend build tool with HMR and optimized production builds
- **ESBuild**: Backend bundling for production deployment
- **TypeScript**: Type safety across the entire codebase
- **Drizzle Kit**: Database schema management and migration tools

### File Upload and Processing
- **Multer**: Express middleware for handling multipart/form-data uploads
- **File System**: Node.js fs module for local file storage operations

### Validation and Forms
- **Zod**: Runtime type validation shared between client and server
- **React Hook Form**: Form state management with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

### State Management and API
- **TanStack Query**: Server state management, caching, and synchronization
- **Date-fns**: Date manipulation and formatting utilities

### Session and Security
- **Express Session**: Session middleware with PostgreSQL storage backend
- **Connect-pg-simple**: PostgreSQL session store adapter
- **Passport.js**: Authentication middleware for Express
- **OpenID Client**: OAuth 2.0 and OpenID Connect client library