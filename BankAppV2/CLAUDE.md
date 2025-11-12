# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

- Install dependencies: `npm install`
- Start development server: `npm start` or `npx expo start`
- Platform-specific development:
  - iOS: `npm run ios`
  - Android: `npm run android`
  - Web: `npm run web`
- Lint code: `npm run lint`
- Reset project (moves starter code to app-example/): `npm run reset-project`

## Architecture Overview

This is an Expo-based React Native banking application using TypeScript, React Query for data management, and Expo Router for navigation.

### Core Technologies
- **Expo SDK 54**: Managed workflow for React Native development
- **React Native 0.81.5** with React 19.1.0
- **TypeScript**: Strict mode enabled with path aliases (@/*)
- **React Query**: API state management and caching
- **Expo Router**: File-based routing with tab navigation
- **Expo Secure Store**: Secure token storage
- **Zod**: Schema validation

### Key Architecture Patterns

#### 1. Authentication Flow
- Session management via `SessionProvider` context in `lib/session.tsx`
- Secure token storage using expo-secure-store
- Auto-redirect to sign-in when not authenticated
- API client automatically includes auth tokens

#### 2. API Layer (`lib/api/`)
- Centralized API client with automatic auth handling
- Modular API endpoints (auth, transactions, users)
- Base URL configuration via `lib/config.ts`
- Error handling with meaningful messages

#### 3. Navigation Structure
- Root layout provides global providers (SafeArea, QueryClient, Session)
- Protected routes under `app/(app)/` with tab navigation
- Public routes for sign-in and registration
- Auto-redirect based on auth state

#### 4. State Management
- React Query for server state
- React Context for authentication state
- Custom hooks for feature-specific logic

### Code Conventions (from Cursor rules)
- Functional components with TypeScript interfaces
- Lowercase with dashes for directories
- Named exports for components
- SafeAreaProvider/SafeAreaView for screen insets
- React Query for data fetching
- Early returns for error handling
- No classes, prefer functional patterns

### API Endpoints
All endpoints are prefixed with `/mini-project/api/`:
- Auth: login, register, me, profile update
- Transactions: my transactions, deposit, withdraw, transfer
- Users: search, get by username

### Development Notes
- No test setup currently configured
- ESLint configured with expo preset
- File-based routing - new screens go in `app/` directory
- Components organized by feature in `components/`
- Shared UI utilities in `lib/ui/`