export const PROJECT_BUDGETS = {
  INR: [
    "₹10,000 - ₹35,000",
    "₹35,000 - ₹50,000",
    "₹50,000 - ₹75,000",
    "₹75,000 - ₹1,00,000",
    "₹1,00,000+",
  ],
  USD: [
    "$0 - $500",
    "$500 - $1,000",
    "$1,000 - $2,500",
    "$2,500 - $5,000",
    "$5,000+",
  ],
} as const;

export function budgetCurrency(internationalNumber: string) {
  return internationalNumber.startsWith("+91") ? "INR" : "USD";
}

export function isBudgetForPhone(budget: string, phone: string) {
  return PROJECT_BUDGETS[budgetCurrency(phone)].some(range => range === budget);
}
