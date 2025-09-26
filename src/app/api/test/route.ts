import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    // Test database connection
    const userCount = await prisma.user.count()

    // Test authentication
    const token = request.cookies.get('harmonix_token')?.value
    let user = null

    if (token) {
      const payload = verifyToken(token)
      if (payload) {
        user = await prisma.user.findUnique({
          where: { id: payload.id },
          select: { id: true, name: true, email: true }
        })
      }
    }

    // Test project creation capability
    const projectCount = await prisma.project.count()

    return NextResponse.json({
      status: 'Backend is working!',
      database: {
        users: userCount,
        projects: projectCount
      },
      authentication: {
        hasToken: !!token,
        isValid: !!user
      },
      user: user ? { id: user.id, name: user.name } : null,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Test API error:', error)
    return NextResponse.json(
      {
        error: 'Backend test failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
