export function detectIntent(
  message: string
) {

  const lower =
    message.toLowerCase()

  if (
    lower.includes("refund")
  ) {
    return "refunds"
  }

  if (
    lower.includes("ticket") ||
    lower.includes("support")
  ) {
    return "tickets"
  }

  if (
    lower.includes("sales") ||
    lower.includes("orders")
  ) {
    return "orders"
  }

  return "general"
}