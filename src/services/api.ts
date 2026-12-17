export async function api<T = { ok: boolean }>(
  path: string,
  method = 'GET',
  data?: unknown,
): Promise<T> {
  const response = await fetch('/api/' + path, {
    method,
    headers: { 'Content-Type': 'application/json', 'X-Invictus': '1' },
    body: JSON.stringify(data),
  })
  const result = await response.json().catch(() => {
    throw Error('Invictus did not respond. Please try again.')
  })
  if (response.status === 401 && !path.startsWith('auth/')) {
    window.dispatchEvent(new Event('invictus:signed-out'))
  }
  if (!response.ok) throw Error(result.error || 'Please try again.')
  return result
}
