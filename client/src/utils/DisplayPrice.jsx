export function DisplayPrice(priceCents) {
  return `$${(priceCents/100).toFixed(2)}`
}