import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

type Params = Promise<{ inviteCode: string }>

// GET /api/scheduleByInviteCode/[inviteCode] - Get schedule by invite code
export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { inviteCode } = await params
    const schedule = await prisma.schedule.findFirstOrThrow({
      where: {
        inviteCode,
      },
      include: {
        users: true,
      },
    })

    return NextResponse.json(schedule)
  } catch (error) {
    console.error('Error fetching schedule by invite code:', error)
    return NextResponse.json(
      { error: 'Schedule not found' },
      { status: 404 }
    )
  }
}
