import { getLoggedUserId } from '../../utils/getLoggedUserId'

export function useLoggedUser() {
  return { id: getLoggedUserId() }
}