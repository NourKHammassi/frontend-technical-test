import { getAvatarColor } from './getAvatarColor'

describe('getAvatarColor', () => {
  it('returns the same color for the same id', () => {
    expect(getAvatarColor(7)).toBe(getAvatarColor(7))
  })

  it('maps different ids across the palette', () => {
    expect(getAvatarColor(0)).not.toBe(getAvatarColor(1))
  })

  it('wraps around the palette with modulo', () => {
    expect(getAvatarColor(0)).toBe(getAvatarColor(6))
  })
})