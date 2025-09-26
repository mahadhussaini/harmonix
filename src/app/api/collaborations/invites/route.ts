import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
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

    // Get collaboration invites for the current user
    const invites = await prisma.collaborationParticipant.findMany({
      where: {
        userId: payload.id,
        isActive: false, // Invites are not yet active
        // Note: We need to identify invites vs active participations
        // For now, we'll return all non-active participations as invites
      },
      include: {
        collaboration: {
          include: {
            project: {
              include: {
                owner: {
                  select: {
                    id: true,
                    name: true,
                    avatar: true
                  }
                }
              }
            }
          }
        }
      },
      orderBy: { joinedAt: 'desc' }
    })

    // Transform to the format expected by the frontend
    const formattedInvites = invites
      .filter(invite => invite.collaboration?.project) // Filter out null projects
      .map(invite => ({
        id: invite.id,
        project: {
          id: invite.collaboration!.project!.id,
          title: invite.collaboration!.project!.title,
          description: invite.collaboration!.project!.description || '',
          owner: invite.collaboration!.project!.owner
        },
        role: invite.role,
        createdAt: invite.joinedAt.toISOString()
      }))

    return NextResponse.json({ invites: formattedInvites })
  } catch (error) {
    console.error('Get collaboration invites error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
