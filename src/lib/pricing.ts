import type { MembershipPlan, Pricing } from "@/content/schemas";

/** Active plans only, ordered by `order` then by position in the content file. */
export function getPublicPlans(plans: readonly MembershipPlan[]): MembershipPlan[] {
  return plans
    .map((plan, index) => ({ plan, index }))
    .filter(({ plan }) => plan.active)
    .sort((a, b) => a.plan.order - b.plan.order || a.index - b.index)
    .map(({ plan }) => plan);
}

/**
 * A price is shown only when the policy allows it and the plan has one.
 * `null` policy (undecided) and "inquiry-only" never show a number.
 */
export function shouldShowPrice(policy: Pricing["pricePolicy"], plan: MembershipPlan): boolean {
  return policy === "public" && plan.price !== null;
}
