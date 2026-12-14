/**
 * Free trial on every plan and interval. Plain constant with no imports, so
 * both server routes and client components can use it (lib/stripe/client.ts
 * must never be imported for values into a client component).
 */
export const TRIAL_DAYS = 7;
