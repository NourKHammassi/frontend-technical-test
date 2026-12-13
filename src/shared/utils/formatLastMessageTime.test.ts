import { formatLastMessageTime } from './formatLastMessageTime'

describe('formatLastMessageTime', () => {
  it('prefixes with "Today at" when the timestamp is today', () => {
    const nowInSeconds = Math.floor(Date.now() / 1000)

    expect(formatLastMessageTime(nowInSeconds)).toMatch(/^Today at /)
  })

  it('shows the date when the timestamp is not today', () => {
    const past = new Date('2024-07-14T14:45:00')
    const result = formatLastMessageTime(Math.floor(past.getTime() / 1000))

    expect(result).not.toMatch(/^Today at /)
    expect(result).toContain('Jul')
  })
})