export function formatLastMessageTime(timestampInSeconds: number): string {
  const date = new Date(timestampInSeconds * 1000)
  const now = new Date()

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()

  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

  if (isToday) {
    return `Today at ${time}`
  }

  const day = date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
  return `${day} at ${time}`
}