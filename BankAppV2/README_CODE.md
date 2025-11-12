# BankApp V2 - Code Documentation

This document provides a comprehensive overview of the codebase structure, patterns, and conventions used in this project.

## Project Overview

BankApp V2 is a modern React Native banking application built with Expo, featuring:
- User authentication and registration
- Account balance management
- Deposit and withdraw operations
- Transaction history
- User directory
- Profile management
- Modern glassmorphism UI design with professional color scheme

### Color Palette

The app uses a sophisticated, professional banking color scheme:

**Primary Colors:**
- **Primary:** Navy/Purple (#1F2054) - Main brand color
- **Primary Variant:** Light Navy (#2B2D5E) - Hover states
- **Secondary:** Muted Purple (#816CA1) - Secondary elements

**Accent Colors:**
- **Accent:** Warm Cream (#F8EDDB) - Soft accent highlights
- **Accent 2:** Soft Lavender (#F3EEF4) - Alternative accent

**Background Colors:**
- **Background:** Off-White (#FAFBFB) - Main background
- **Surface:** Light Gray (#F5F5F5) - Card backgrounds
- **Elevated:** White (#FFFFFF) - Elevated elements

**Text Colors:**
- **On Background:** Dark Navy (#101347) - Primary text
- **On Surface:** Navy (#1C2055) - Secondary text
- **Muted:** Light Gray (#CDD1E2) - Disabled/muted text

**Status Colors:**
- **Success:** Green (#4CAF50) - Positive actions (deposits)
- **Error:** Red (#E53935) - Negative actions (withdrawals, errors)
- **Warning:** Orange (#FFA726) - Warnings

**Gradients:**
- **Hero Gradient:** #2B2D5E → #1C2055 (dark purple)
- **Card Gradient:** #F8EDDB → #F3EEF4 (cream to lavender)

## Technology Stack

- **React Native 0.81.5** - Mobile app framework
- **Expo SDK 54** - Development platform
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - File-based navigation
- **React Query** - Server state management
- **Expo Secure Store** - Secure token storage
- **LinearGradient & BlurView** - Modern UI effects

## Project Structure

```
BankAppV2/
├── app/                          # File-based routing (screens)
│   ├── (app)/                    # Protected routes (requires auth)
│   │   ├── _layout.tsx          # Tab navigation layout
│   │   ├── index.tsx            # Home screen (transactions)
│   │   ├── users.tsx            # Users directory screen
│   │   └── profile.tsx          # User profile screen
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Entry point (redirects based on auth)
│   ├── sign-in.tsx              # Sign in screen
│   └── create-account.tsx       # Registration screen
├── components/                   # Reusable UI components
│   └── transactions/
│       └── actions-panel.tsx    # Deposit/withdraw panel
├── lib/                         # Core application logic
│   ├── api/                     # API client and endpoints
│   │   ├── client.ts           # HTTP client with auth
│   │   ├── auth.ts             # Auth endpoints
│   │   ├── transactions.ts     # Transaction endpoints
│   │   └── users.ts            # User endpoints
│   ├── features/                # Feature-specific logic
│   │   └── transactions/
│   │       └── hooks.ts        # Transaction React Query hooks
│   ├── ui/                      # UI utilities
│   │   ├── theme.ts            # Design tokens (colors, spacing, etc.)
│   │   └── alerts.ts           # Alert utilities
│   ├── utils/                   # Helper functions
│   │   └── url.ts              # URL validation utilities
│   ├── constants.ts            # App-wide constants
│   ├── config.ts               # Configuration
│   ├── session.tsx             # Session management (Context)
│   └── secure-storage.ts       # Secure token storage
└── assets/                      # Images, fonts, etc.
```

## Key Concepts

### 1. File-Based Routing (Expo Router)

Screens are organized in the `app/` directory:
- `app/index.tsx` - Entry point, redirects based on auth state
- `app/(app)/` - Protected routes with tab navigation
- File names become routes automatically

### 2. Session Management

**Location:** `lib/session.tsx`

Uses React Context to provide authentication state and methods throughout the app:
- `isAuthenticated` - Boolean indicating if user is logged in
- `user` - Current user data
- `signIn()` - Authenticate user
- `register()` - Create new account
- `signOut()` - Clear session
- `refreshMe()` - Reload user data

**Usage:**
```typescript
const { user, signIn, signOut } = useSession();
```

### 3. API Client

**Location:** `lib/api/client.ts`

Centralized HTTP client with automatic:
- Auth token inclusion from secure storage
- JSON request/response handling
- Error parsing and formatting
- Type-safe responses via generics

**Usage:**
```typescript
const user = await apiRequest<User>({
  path: '/mini-project/api/auth/me',
  method: 'GET'
});
```

### 4. Theme System

**Location:** `lib/ui/theme.ts`

Design tokens for consistent styling:
- **colors** - Brand colors, gradients, glass effects
- **spacing** - xs, sm, md, lg, xl, xxl (4px to 32px)
- **borderRadius** - sm, md, lg, xl, full
- **shadows** - sm, md, lg, colored
- **typography** - h1, h2, h3, body, small

**Usage:**
```typescript
import { colors, spacing } from '../lib/ui/theme';

<View style={{ padding: spacing.lg, backgroundColor: colors.primary }} />
```

### 5. Constants

**Location:** `lib/constants.ts`

Centralized constants for:
- **VALIDATION** - Min lengths, min amounts
- **MESSAGES** - User-friendly error messages
- **API_PATHS** - API endpoint paths
- **TRANSACTION_TYPES** - deposit, withdraw, transfer

### 6. SafeAreaView Pattern

All screens use SafeAreaView to respect device notches/status bars:

```typescript
<LinearGradient style={styles.container}>
  <SafeAreaView style={styles.container} edges={['top']}>
    {/* Screen content */}
  </SafeAreaView>
</LinearGradient>
```

## Design Patterns

### Component Structure

```typescript
/**
 * Component documentation
 * Explains purpose, features, and usage
 */

// 1. Imports (organized)
import React from 'react';
import { View } from 'react-native';

// 2. Types/Interfaces
interface Props {
  // ...
}

// 3. Component
export function Component({ prop }: Props) {
  // 4. Hooks
  const [state, setState] = useState();

  // 5. Handlers
  function handleAction() {
    // ...
  }

  // 6. Render
  return <View />;
}

// 7. Styles
const styles = StyleSheet.create({
  // ...
});
```

### Error Handling

All async operations use try-catch:

```typescript
try {
  await apiCall();
} catch (e) {
  // Show user-friendly error
  showErrorAlert((e as Error).message, "Operation failed");
}
```

### Loading States

Use boolean flags for loading states:

```typescript
const [isLoading, setIsLoading] = useState(false);

async function loadData() {
  setIsLoading(true);
  try {
    // ...
  } finally {
    setIsLoading(false); // Always reset
  }
}
```

## Code Style Guidelines

### 1. TypeScript

- Use interfaces for object shapes
- Avoid `any` type
- Use generics for reusable functions
- Document complex types

### 2. React

- Functional components only
- Use hooks (no classes)
- Named exports for components
- Memoize expensive computations

### 3. Naming Conventions

- **Components:** PascalCase (`ActionsPanel`)
- **Functions:** camelCase (`handleSubmit`)
- **Constants:** UPPER_SNAKE_CASE (`MAX_LENGTH`)
- **Files:** kebab-case (`actions-panel.tsx`)
- **Directories:** kebab-case (`transactions/`)

### 4. Comments

- JSDoc for functions, components, and modules
- Inline comments for complex logic
- Explain "why", not "what"

### 5. Styling

- Use StyleSheet.create()
- Import theme tokens
- Group related styles
- Descriptive style names

## Common Tasks

### Adding a New Screen

1. Create file in `app/` or `app/(app)/`
2. Export default function component
3. Use SafeAreaView for proper spacing
4. Add to tab navigation if needed (in `_layout.tsx`)

### Adding a New API Endpoint

1. Define types in appropriate file (`lib/api/*.ts`)
2. Create function using `apiRequest`
3. Export function
4. Use in components or create React Query hook

### Modifying Theme

1. Update `lib/ui/theme.ts`
2. Changes apply everywhere automatically
3. Restart dev server to see changes

### Adding Form Validation

1. Add rules to `lib/constants.ts` (VALIDATION)
2. Add messages to `lib/constants.ts` (MESSAGES)
3. Use in component validation logic

## Debugging Tips

### Check Auth State
```typescript
const { user, token, isAuthenticated } = useSession();
console.log({ user, token, isAuthenticated });
```

### Inspect API Calls
Add console.log in `lib/api/client.ts`:
```typescript
console.log('API Request:', url, options);
console.log('API Response:', json);
```

### View Errors
All errors are shown via `showErrorAlert` - check the alert

## Performance Considerations

1. **useMemo** - Memoize expensive computations and components
2. **useCallback** - Memoize functions passed as props
3. **React Query** - Automatic caching and deduplication
4. **Lazy Loading** - Screens load on-demand via Expo Router

## Security Notes

1. Tokens stored in Expo Secure Store (encrypted)
2. Never log sensitive data
3. Always validate user input
4. Use HTTPS for all API calls
5. Handle auth errors gracefully

## Testing

Currently no tests configured. Recommended setup:
- **Jest** - Unit testing
- **React Native Testing Library** - Component testing
- **Detox** - E2E testing

## Future Improvements

- [ ] Add pull-to-refresh on transaction list
- [ ] Add transfer functionality
- [ ] Add transaction filtering/search
- [ ] Add biometric authentication
- [ ] Add dark mode support
- [ ] Add offline support
- [ ] Add unit tests
- [ ] Add E2E tests

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/routing/introduction/)
- [React Query Documentation](https://tanstack.com/query/latest)

---

**Last Updated:** 2025-01-12
**Version:** 2.0.0
