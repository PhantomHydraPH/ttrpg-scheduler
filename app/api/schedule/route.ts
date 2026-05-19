import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

// POST /api/schedule - Create a new schedule
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name } = body

    const schedule = await prisma.schedule.create({
      data: {
        name,
        inviteCode: crypto.randomBytes(5).toString('hex'),
      },
    })

    return NextResponse.json(schedule)
  } catch (error) {
    console.error('Error creating schedule:', error)
    return NextResponse.json(
      { error: 'Failed to create schedule' },
      { status: 500 }
    )
  }
}
