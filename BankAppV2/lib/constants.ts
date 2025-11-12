/**
 * Application Constants
 *
 * Centralized constants for validation rules, error messages, and configuration
 */

/**
 * Validation rules for user input
 */
export const VALIDATION = {
  /** Minimum length for username and password */
  MIN_USERNAME_LENGTH: 3,
  MIN_PASSWORD_LENGTH: 3,

  /** Minimum amount for transactions */
  MIN_TRANSACTION_AMOUNT: 0.01,
} as const;

/**
 * User-friendly error and validation messages
 */
export const MESSAGES = {
  // Auth validation
  INVALID_CREDENTIALS: "Enter a valid username and password (min 3 chars)",
  INVALID_IMAGE_URL: "Image must be a public URL (http/https). Local files are not supported.",

  // Transaction messages
  INVALID_AMOUNT: "Please enter a valid amount",

  // Session errors
  SESSION_EXPIRED: "Your session has expired. Please sign in again.",

  // Generic errors
  NETWORK_ERROR: "Network error. Please check your connection.",
  UNKNOWN_ERROR: "Something went wrong. Please try again.",
} as const;

/**
 * API endpoint paths (for reference and consistency)
 */
export const API_PATHS = {
  // Auth endpoints
  LOGIN: "/mini-project/api/auth/login",
  REGISTER: "/mini-project/api/auth/register",
  ME: "/mini-project/api/auth/me",
  UPDATE_PROFILE: "/mini-project/api/auth/update",

  // Transaction endpoints
  MY_TRANSACTIONS: "/mini-project/api/transaction/my",
  DEPOSIT: "/mini-project/api/transaction/deposit",
  WITHDRAW: "/mini-project/api/transaction/withdraw",
  TRANSFER: "/mini-project/api/transaction/transfer",

  // User endpoints
  USERS: "/mini-project/api/auth/users",
  USER_BY_ID: "/mini-project/api/auth/user",
} as const;

/**
 * Transaction types
 */
export const TRANSACTION_TYPES = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
  TRANSFER: "transfer",
} as const;
