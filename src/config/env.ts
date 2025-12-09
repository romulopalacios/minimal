/**
 * Environment variables configuration
 * Add your environment variables here for type safety
 */

export const env = {
  // App
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',

  // Database (Phase 3)
  // NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  // NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,

  // Analytics (Future)
  // NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
} as const;

// Validate required environment variables
export function validateEnv() {
  const required: (keyof typeof env)[] = ['NODE_ENV'];

  const missing = required.filter((key) => !env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}
