import { getAvatarColor } from '../utils/getAvatarColor'

interface AvatarProps {
  id: number
  nickname: string
  size?: 'sm' | 'md'
}

export function Avatar({ id, nickname, size = 'md' }: AvatarProps) {
  const sizeClass = size === 'sm' ? 'h-9 w-9 text-sm' : 'h-11 w-11 text-base'

  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full font-semibold text-white ${sizeClass}`}
      style={{ backgroundColor: getAvatarColor(id) }}
    >
      {nickname.charAt(0).toUpperCase()}
    </span>
  )
}