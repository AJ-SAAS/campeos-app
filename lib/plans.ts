import { TRIAL_DAYS } from "@/lib/trial";

/**
 * What the paywall (app/start) shows for each plan. Plain data, safe in the
 * browser. The real prices live in Stripe (see lib/stripe/client.ts): keep
 * these numbers the same as the Stripe prices and the sales page.
 */
export type PaywallPlan = "starter" | "pro";
export type PaywallInterval = "monthly" | "yearly";

export const PAYWALL_PLANS: Record<
  PaywallPlan,
  { name: string; perMonth: Record<PaywallInterval, number>; charge: Record<PaywallInterval, number>; tagline: string; features: string[] }
> = {
  starter: {
    name: "Starter",
    perMonth: { monthly: 39, yearly: 33 },
    charge: { monthly: 39, yearly: 396 },
    tagline: "For your first launches.",
    features: [
      "3 full campaigns a month",
      "Email, SMS, ads and social posts in each one",
      "We scan your website to learn your brand",
      "2 saved offers, with the No-Brainer offer improver",
      "Save up to 20 winners",
      "Learn from 3 sales calls a month",
      "1 person, email support",
    ],
  },
  pro: {
    name: "Pro",
    perMonth: { monthly: 99, yearly: 83 },
    charge: { monthly: 99, yearly: 996 },
    tagline: "For people who launch all year.",
    features: [
      "Unlimited campaigns and offers",
      "Unlimited winners. Your agent learns from every one",
      "Unlimited sales calls",
      "Get new campaign types first",
      "Your team, up to 5 people",
      "Priority support",
      "I personally review your first launch",
    ],
  },
};

/** The most a yearly plan saves, for the "Save up to" tag. */
export const MAX_YEARLY_SAVING = Math.max(
  ...Object.values(PAYWALL_PLANS).map((p) => p.charge.monthly * 12 - p.charge.yearly)
);

/** "December 21, 2026": the day a trial started today ends. */
export function trialEndLabel(from = new Date()): string {
  const d = new Date(from.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function money(n: number): string {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}
