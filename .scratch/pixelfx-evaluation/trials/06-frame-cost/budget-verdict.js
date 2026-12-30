export function budgetVerdict(msPerUnit, budgetMs) {
  return msPerUnit <= budgetMs ? "within-budget" : "over-budget";
}
