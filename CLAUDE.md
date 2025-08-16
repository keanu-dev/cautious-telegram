# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application built as a romantic date proposal wizard. The app presents a multi-step form asking someone to go on a date, with data collection and email notification functionality.

## Development Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build production version
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

Note: The project uses pnpm as the package manager (pnpm-lock.yaml present).

## Architecture & Structure

### Framework Stack
- **Frontend**: Next.js 15 with React 19, TypeScript, App Router
- **Styling**: Tailwind CSS v4 with shadcn/ui components
- **Fonts**: Playfair Display (serif) and DM Sans (sans-serif)
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Email**: Nodemailer for notifications

### Key Components
- **Main App**: `app/page.tsx` - Multi-step date proposal wizard
- **API Routes**: 
  - `app/api/save-data/route.ts` - Saves form data to JSON files in `/data` directory
  - `app/api/send-email/route.ts` - Sends email notifications via Gmail SMTP
- **UI Components**: Full shadcn/ui component library in `components/ui/`
- **Utilities**: `lib/utils.ts` contains the `cn()` function for class merging

### State Management
The app uses React useState for managing:
- Current step in the wizard
- Form answers (date preferences, location, selected date)
- Modal visibility states

### Data Flow
1. User completes multi-step form
2. Data is submitted to `/api/save-data` (saves JSON file)
3. Email is sent via `/api/send-email` using Gmail SMTP
4. Success modal is shown to user

## Configuration Notes

### Environment Variables Required
For email functionality to work, create a `.env.local` file with:
- `GMAIL_USER` - Gmail address for sending notifications
- `GMAIL_APP_PASSWORD` - Gmail app password for SMTP authentication

**Gmail Setup Instructions:**
1. Enable 2-factor authentication on your Gmail account
2. Go to Google Account settings > Security > App Passwords
3. Generate a new app password for this application
4. Use your Gmail address and the generated app password in `.env.local`

See `.env.example` for the required format.

### Build Configuration
The Next.js config ignores ESLint and TypeScript errors during builds (`ignoreDuringBuilds: true`), and disables image optimization.

### shadcn/ui Setup
- Style: "new-york" 
- Uses CSS variables for theming
- Path aliases configured: `@/components`, `@/lib`, `@/hooks`, `@/ui`

## File Structure Patterns
- `app/` - Next.js App Router pages and API routes
- `components/ui/` - shadcn/ui components
- `components/` - Custom components (theme-provider)
- `lib/` - Utility functions
- `hooks/` - Custom React hooks
- `public/` - Static assets (placeholder images)