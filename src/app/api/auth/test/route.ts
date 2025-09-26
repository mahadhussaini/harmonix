import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('harmonix_token')?.value

    const hasToken = !!token

    return NextResponse.json({
      hasToken,
      token: hasToken ? '[TOKEN PRESENT]' : null,
      message: hasToken
        ? 'Token found - should authenticate user'
        : 'No token found - should return null user'
    })
  } catch (error) {
    console.error('Auth test error:', error)
    return NextResponse.json(
      { error: 'Test failed', hasToken: false },
      { status: 500 }
    )
  }
}
