import type { User } from '../types'
import { get, post, put, remove } from './http'

export function getUsers(): Promise<User[]> {
  return get<User[]>('/users')
}

export function getUserById(id: string): Promise<User> {
  return get<User>(`/users/${encodeURIComponent(id)}`)
}

export function createUser(user: User): Promise<User> {
  return post<User>('/users', user)
}

export function updateUser(
  id: string,
  user: Partial<User>,
): Promise<User> {
  return put<User>(
    `/users/${encodeURIComponent(id)}`,
    user,
  )
}

export function deleteUser(id: string): Promise<void> {
  return remove(`/users/${encodeURIComponent(id)}`)
}