import { apiClient } from '../../../shared/lib/apiClient'
import type { User } from '../../../types/user'

export async function getUsers(): Promise<User[]> {
  const { data } = await apiClient.get<User[]>('/users')
  return data
}