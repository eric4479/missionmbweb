# Mission Metal Buildings - replit.md

## Overview

Mission Metal Buildings is a professional static website for a Florida-based metal building company. The application features a modern React frontend showcasing metal building products and services with direct contact information display. The site includes product galleries, a building configurator, and comprehensive company information without complex form integrations.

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

### Contact Information System
- **Direct Contact Display**: Phone, email, and business hours prominently displayed
- **Service Areas**: Clear coverage areas throughout Florida
- **Contact Methods**: Multiple ways for customers to reach the company
- **No Forms**: Simplified approach focusing on direct communication

### Product Showcase
- **Building Configurator**: Interactive 3D building design tool (in development)
- **Gallery System**: Categorized image galleries for different building types
- **Product Pages**: Detailed product information and specifications

### Mobile Navigation
- **Animated Hamburger Menu**: Touch-friendly navigation with smooth animations
- **Responsive Design**: Mobile-optimized interface with proper touch targets
- **Framer Motion Animations**: Staggered menu item animations and hamburger transformation
- **Accessibility**: ARIA attributes and keyboard navigation support

### Simplified Architecture
- **Static Content**: Focus on displaying company information and services
- **Direct Communication**: Encouraging phone and email contact
- **Clean Design**: Professional presentation without complex integrations

## Data Flow

### User Experience Flow
1. User visits website to view metal building services
2. User browses product galleries and company information
3. User contacts company directly via phone or email
4. Company responds to inquiries through direct communication
5. Professional consultation and quote process handled offline

## External Dependencies

### Third-Party Services
- **Replit**: Development and deployment platform
- **External Services**: Removed complex integrations for simplified approach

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
- **Minimal Setup**: No external API keys required
- **Static Configuration**: Simple environment setup
- **Security**: Basic security without complex integrations

## Changelog

```
Changelog:
- June 19, 2025: Initial setup
- June 19, 2025: Added interactive 3D building configurator
- July 10, 2025: Removed HubSpot, SendGrid, and complex forms
- July 10, 2025: Simplified to static website with direct contact info
- July 10, 2025: Updated architecture for cleaner approach
- July 10, 2025: Rolled back to production version - confirmed simplified static approach
- July 10, 2025: Implemented mobile-friendly navigation with animated hamburger menu
- July 10, 2025: Comprehensive mobile-first optimizations completed:
  * Enhanced hero sections with gradient overlays for better text readability
  * Reduced hero section heights on mobile (500px vs 600px desktop)
  * Added mobile-specific contact info in hero banners
  * Improved sticky navigation with backdrop blur effects
  * Created floating action button for mobile quick access
  * Added emoji icons to CTAs for better visual appeal
  * Enhanced mobile menu with clickable contact information
  * Optimized button layouts for mobile touch targets
- July 19, 2025: Enhanced button visibility and contrast throughout website
- July 19, 2025: Implemented functional contact form with email notifications:
  * Contact form now submits data to backend API
  * Added form validation and error handling
  * Integrated SendGrid for email notifications to info@missionmb.com
  * Removed email address links, replaced with contact form references
  * Updated messaging to prioritize 3D Designer and contact form
  * Form submissions stored in memory database for admin access
- July 19, 2025: Temporarily switched to Google Form integration:
  * Contact form now redirects to Google Form for immediate functionality
  * Preserved backend email integration code for future SendGrid setup
  * Maintained all UI improvements and email link removals
  * Form provides clear messaging about redirection process
- July 19, 2025: Simplified contact form to eliminate redundant fields:
  * Removed all form input fields to avoid duplication with Google Form
  * Contact form now shows single button to open Google Form in new tab
  * Maintained professional design with contact info and 3D Designer promotion
  * Clean, simple user experience without unnecessary steps
- July 19, 2025: Implemented enhanced floating call-to-action button:
  * Replaced basic floating action button with advanced FloatingCTA component
  * Features expandable menu with 3D Designer, Get Quote, and Call Now options
  * Appears after scrolling 200px with smooth animations and pulsing effect
  * Includes backdrop blur, staggered menu animations, and toast notifications
  * Integrates with Google Form for contact submissions
  * Responsive design works on all device sizes
- July 19, 2025: Enhanced smooth scrolling with animated transitions:
  * Implemented custom smooth scroll with cubic easing animation
  * Added scroll target highlighting with orange glow effect
  * Dynamic navbar height calculation for accurate positioning
  * Enhanced hash link handling with URL updates
  * Added fade-in animations for sections using intersection observer
  * Improved accessibility with focus states and smooth transitions
  * Custom easing function for more natural scroll animations
- July 19, 2025: Comprehensive mobile optimization and SEO enhancements:
  * Enhanced HTML meta tags with mobile-first viewport settings
  * Implemented Core Web Vitals monitoring with PerformanceObserver
  * Added WebVitalsReporter for real-time performance tracking
  * Created WebVitalsOptimizer for device-specific performance tuning
  * Enhanced LazyImage component with connection-aware loading
  * Added MobileOptimizedButton with 44px+ touch targets
  * Implemented critical CSS inlining for above-the-fold content
  * Created service worker for offline functionality and caching
  * Added comprehensive structured data for better search results
  * Generated mobile-optimized sitemap.xml with image markup
  * Configured robots.txt for optimal search engine crawling
  * Added Progressive Web App manifest with shortcuts
  * Enhanced mobile navigation with improved touch interactions
  * Implemented performance monitoring for image loading
  * Added DNS prefetching and resource hints for faster loading
  * Created mobile-specific utility classes in CSS
  * Enhanced accessibility with focus states and ARIA labels
  * Optimized font loading with font-display: swap
  * Implemented connection speed detection for adaptive loading
- July 19, 2025: Removed all email addresses and replaced with Google Form integration:
  * Eliminated info@missionmb.com from all components and pages
  * Updated Footer, ContactPage, Accessibility, Privacy Policy, and Terms pages
  * Replaced StaticContactForm with SimpleGoogleFormButton component
  * All contact now directs to Google Form or phone calls
  * Maintains professional appearance while eliminating email maintenance
- July 19, 2025: Static deployment optimization for cost reduction:
  * Replaced server-dependent contact forms with Google Forms integration
  * Created StaticContactForm component with no server dependencies
  * Generated static-build.js script for converting to static HTML
  * Added netlify.toml for optimized Netlify deployment
  * Created comprehensive STATIC_DEPLOYMENT.md guide
  * Eliminated server costs ($15-50/month) for static hosting ($0-5/month)
  * Added Netlify, Vercel, and GitHub Pages deployment configurations
  * Optimized all components to work without server-side rendering
  * Maintained all SEO and performance optimizations in static build
  * Added security headers and caching rules for static hosting
- July 19, 2025: Verified and corrected all contact information:
  * Updated all Google Form URLs to correct form ID: 1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ
  * Updated all 3D Designer links to correct URL: https://design.missionmb.com/
  * Verified and corrected all phone numbers to (321) 977-5059 with proper tel: links
  * Removed all placeholder phone numbers (555) 123-4567
  * Updated SimpleGoogleFormButton, adminRoutes, and all tel: links
  * All contact information now consistent across 19+ components and pages
  * Updated all business hours to "Mon.-Sat. 8a-6p" across all components
  * Changed from old hours (Mon-Fri 8AM-5PM) to new extended hours including Saturday
  * Updated Footer, ContactForm, ContactPage, MobileMenu, Accessibility page, and structured data
- July 19, 2025: PageSpeed Insights performance optimizations:
  * Analyzed PageSpeed report showing 79/100 performance score with specific issues
  * Enhanced cache headers in netlify.toml for 1-year asset caching (addresses 1,216 KiB savings)
  * Added preconnect hints for fonts.googleapis.com and fonts.gstatic.com (saves 1,200ms)
  * Implemented critical resource preloading with fetchpriority="high" for LCP image
  * Created CriticalImagePreloader and PerformanceOptimizer components
  * Updated SEOHead with proper preconnect links for external domains
  * Documented image compression strategy for 725 KiB potential savings
  * Enhanced netlify.toml with optimized cache control and resource hints
  * Expected performance improvement: LCP 4.1s→2.5s, FCP 2.9s→1.8s, Score 79→90+
- July 19, 2025: Advanced PageSpeed performance fixes implemented:
  * Fixed LCP image optimization with fetchpriority="high" on M3.webp hero image
  * Eliminated render-blocking fonts by implementing non-blocking loading strategy
  * Created ResponsiveImage component for proper image sizing and delivery
  * Enhanced CriticalCSS component with above-the-fold optimizations
  * Added PerformanceMonitorEnhanced for real-time Core Web Vitals tracking
  * Updated cache headers for all image formats (.webp, .png, .jpg) with 1-year TTL
  * Implemented font-display: swap for faster text rendering
  * Created image optimization script for 725 KiB savings on problem images
  * Expected improvements: Score 69→85+, LCP 6.3s→3.5s, FCP 3.2s→1.8s
- July 19, 2025: Comprehensive SEO optimization and analytics implementation:
  * Implemented Google Analytics 4 tracking with measurement ID G-P3KJ4HHD8N
  * Added location-specific pages for Orlando, Tampa, and Jacksonville markets
  * Created TrustSignals component with customer testimonials and certifications
  * Enhanced mobile performance optimization with MobilePerformanceOptimizer
  * Implemented advanced lazy loading with AdvancedLazyImage component
  * Added analytics event tracking for all Google Form interactions
  * Created CriticalResourcePreloader for faster initial page loads
  * Added comprehensive structured data markup for better search results
  * Enhanced EnhancedContactButton with click tracking and mobile optimization
  * Integrated WebVitalsOptimizer for real-time performance monitoring
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```