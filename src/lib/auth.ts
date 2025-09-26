import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from './database'
import { UserRole } from '@prisma/client'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key'

export interface UserPayload {
  id: string
  email: string
  name: string
  role: string
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(payload: UserPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): UserPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserPayload
  } catch {
    return null
  }
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    return null
  }

  const isValidPassword = await verifyPassword(password, user.password)

  if (!isValidPassword) {
    return null
  }

  // Convert JSON strings back to arrays
  const instruments = JSON.parse(user.instruments || '[]')
  const genres = JSON.parse(user.genres || '[]')

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    bio: user.bio,
    avatar: user.avatar,
    role: user.role,
    instruments,
    genres,
    followers: user.followers,
    following: user.following,
    createdAt: user.createdAt,
  }
}

export async function createUser(data: {
  email: string
  password: string
  name: string
  role: string
  instruments: string[]
  genres: string[]
}) {
  const hashedPassword = await hashPassword(data.password)

  const user = await prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
      name: data.name,
      role: data.role as UserRole,
      instruments: JSON.stringify(data.instruments),
      genres: JSON.stringify(data.genres),
    },
  })

  // Return user without password
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _, ...userWithoutPassword } = user
  return {
    ...userWithoutPassword,
    instruments: data.instruments,
    genres: data.genres,
  }
}

export async function getUserById(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
  })

  if (!user) return null

  const instruments = JSON.parse(user.instruments || '[]')
  const genres = JSON.parse(user.genres || '[]')

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _, ...userWithoutPassword } = user
  return {
    ...userWithoutPassword,
    instruments,
    genres,
  }
}

export async function updateUser(id: string, data: Partial<{
  name: string
  bio: string
  avatar: string
  instruments: string[]
  genres: string[]
}>) {
  const updateData: {
    name?: string
    bio?: string
    avatar?: string
    instruments?: string
    genres?: string
  } = {}

  if (data.name !== undefined) updateData.name = data.name
  if (data.bio !== undefined) updateData.bio = data.bio
  if (data.avatar !== undefined) updateData.avatar = data.avatar
  if (data.instruments !== undefined) updateData.instruments = JSON.stringify(data.instruments)
  if (data.genres !== undefined) updateData.genres = JSON.stringify(data.genres)

  const user = await prisma.user.update({
    where: { id },
    data: updateData,
  })

  const instruments = JSON.parse(user.instruments || '[]')
  const genres = JSON.parse(user.genres || '[]')

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _, ...userWithoutPassword } = user
  return {
    ...userWithoutPassword,
    instruments,
    genres,
  }
}
