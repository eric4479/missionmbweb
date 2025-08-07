# Mission Metal Buildings - replit.md

## Overview

Mission Metal Buildings is a full-stack web application for a Florida-based metal building company. The application features a modern React frontend with a comprehensive contact form system, HubSpot CRM integration, and an Express.js backend with PostgreSQL database storage. The site showcases metal building products, includes a building configurator, and provides a complete customer inquiry management system.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI primitives with custom Tailwind CSS styling
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for contact form submissions and admin functions
- **Middleware**: JSON parsing, URL encoding, request logging, and error handling

### Database Architecture
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Defined in shared TypeScript files for type consistency across frontend and backend

## Key Components

### Contact Management System
- **Contact Form**: Multi-step form with validation for customer inquiries
- **Data Storage**: Contact requests stored in PostgreSQL with structured fields
- **Admin Dashboard**: Simple HTML dashboard at `/admin/contacts` for viewing submissions
- **HubSpot Integration**: Automatic CRM contact creation and deal management

### HubSpot CRM Integration
- **Service Layer**: Dedicated HubSpot service for API interactions
- **Contact Management**: Creates or updates contacts with project details
- **Deal Creation**: Automatically creates deals associated with new contacts
- **Error Handling**: Fallback email notifications when HubSpot is unavailable
- **Data Storage**: Uses hs_content_membership_notes for project details when custom properties are unavailable
- **Status**: Requires valid HubSpot API key with CRM permissions

### Product Showcase
- **Building Configurator**: Interactive 3D building design tool (in development)
- **Gallery System**: Categorized image galleries for different building types
- **Product Pages**: Detailed product information and specifications

### Email Integration
- **SendGrid Integration**: Email notifications for contact form submissions
- **Fallback System**: Email backup when HubSpot integration fails
- **Template System**: Structured email templates for notifications

## Data Flow

### Contact Form Submission Flow
1. User completes contact form on frontend
2. Form data validated using Zod schema
3. Data sent to `/api/contact` endpoint
4. Backend validates data and stores in PostgreSQL
5. HubSpot service creates/updates contact and deal
6. Success/error response returned to frontend
7. User receives confirmation message

### HubSpot Integration Flow
1. Contact form submission triggers HubSpot service
2. Service searches for existing contact by email
3. Creates new contact or updates existing one
4. Creates associated deal with project details
5. Returns integration status to calling function

### Admin Data Access
1. Admin accesses `/admin/contacts` endpoint
2. Backend retrieves all contact requests from database
3. Simple HTML dashboard displays contact information
4. Statistics and contact details presented in organized format

## External Dependencies

### Third-Party Services
- **HubSpot API**: CRM integration for contact and deal management
- **SendGrid**: Email service for notifications and fallbacks
- **Neon Database**: Serverless PostgreSQL hosting
- **Replit**: Development and deployment platform

### Key NPM Packages
- **Frontend**: React, Wouter, Radix UI, TanStack Query, React Hook Form, Zod
- **Backend**: Express, Drizzle ORM, @neondatabase/serverless
- **Styling**: Tailwind CSS, class-variance-authority
- **Build Tools**: Vite, esbuild, TypeScript

## Deployment Strategy

### Development Environment
- **Platform**: Replit with Node.js 20 and PostgreSQL 16 modules
- **Hot Reload**: Vite development server with HMR
- **Database**: Drizzle migrations with push commands
- **Environment**: NODE_ENV=development

### Production Deployment
- **Build Process**: Vite builds frontend, esbuild bundles backend
- **Deployment Target**: Replit autoscale deployment
- **Environment**: NODE_ENV=production
- **Database**: Production PostgreSQL with connection string
- **Port Configuration**: Internal port 5000, external port 80

### Environment Configuration
- **Required Variables**: DATABASE_URL, HUBSPOT_API_KEY, SENDGRID_API_KEY
- **Optional Variables**: Various email and notification settings
- **Security**: Environment variables managed through Replit secrets

## Changelog

```
Changelog:
- June 19, 2025: Initial setup
- June 19, 2025: Integrated HubSpot CRM for lead management
- June 19, 2025: Added interactive 3D building configurator
- June 19, 2025: Created admin dashboard for contact management
- June 19, 2025: Enhanced email notifications with SendGrid
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```