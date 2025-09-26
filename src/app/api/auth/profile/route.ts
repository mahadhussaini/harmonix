import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, updateUser } from '@/lib/auth'

export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get('harmonix_token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'No authentication token' },
        { status: 401 }
      )
    }

    const payload = verifyToken(token)

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const { name, bio, instruments, genres } = await request.json()

    const user = await updateUser(payload.id, {
      name,
      bio,
      instruments,
      genres,
    })

    return NextResponse.json({
      user,
      message: 'Profile updated successfully'
    })
  } catch (error) {
    console.error('Update profile error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
