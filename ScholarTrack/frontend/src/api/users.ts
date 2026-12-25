
import type { User } from '../types'
import { get, post, put, remove } from './http'

export interface CreateUserPayload {
  fullName: string
  email: string
  password: string
}

export interface CreatedUser {
  id: string
  fullName: string
  email: string
  role: 'STUDENT' | 'ADMIN'
  createdAt: string
}

export function getUsers(): Promise<User[]> {
  return get<User[]>('/users')
}

export function getUserById(id: string): Promise<User> {
  return get<User>(`/users/${encodeURIComponent(id)}`)
}

export function createUser(
  user: CreateUserPayload,
): Promise<CreatedUser> {
  return post<CreatedUser>('/users', user)
}

export function updateUser(
  id: string,
  user: Partial<User>,
): Promise<User> {
  return fetchUpdateUser(id, user)
}

async function fetchUpdateUser(
  id: string,
  user: Partial<User>,
): Promise<User> {
  const response = await fetch(
    `http://localhost:3000/users/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(user),
    },
  )

  if (!response.ok) {
    throw new Error(`Update failed: ${response.status}`)
  }

  return response.json() as Promise<User>
}

export function deleteUser(id: string): Promise<void> {
  return remove(`/users/${encodeURIComponent(id)}`)
}
