export function centsToDisplay(cents) {
  return (cents / 100).toFixed(2);
}

export function dollarsToCents(dollars) {
  return Math.round(parseFloat(dollars) * 100);
}

export function formatCurrency(cents) {
  const sign = cents < 0 ? "-" : "";
  return `${sign}$${centsToDisplay(Math.abs(cents))}`;
}
