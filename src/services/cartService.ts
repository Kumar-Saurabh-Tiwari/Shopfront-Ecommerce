// Fake Store API has no real cart endpoint, so we simulate the network
// behavior a real "add to cart" request would have (latency + occasional failure).
export async function simulateAddToCart(): Promise<void> {
  const delay = 700 + Math.random() * 500

  await new Promise((resolve) => setTimeout(resolve, delay))

  const shouldFail = Math.random() < 0.1
  if (shouldFail) {
    throw new Error('Unable to add item. Please try again.')
  }
}
