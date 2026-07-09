const networkDelayMs = 800

/* имитация задержки сети для показа скелетонов */
export async function simulateClientNetworkDelay(): Promise<void> {
  if (!import.meta.client) {
    return
  }

  await new Promise(resolve => setTimeout(resolve, networkDelayMs))
}