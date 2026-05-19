import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import _ from 'lodash'
import { stripUser } from '@/lib/utils'

type Params = Promise<{ id: string; userId: string }>

// GET /api/schedule/[id]/user/[userId] - Get a specific user
export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { id, userId } = await params
    const user = await prisma.scheduleUser.findFirstOrThrow({
      where: {
        id: parseInt(userId, 10),
        scheduleId: parseInt(id, 10),
      },
      include: {
        schedule: true,
      },
    })

    return NextResponse.json(stripUser(user))
  } catch (error) {
    console.error('Error fetching user:', error)
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }
}

// PUT /api/schedule/[id]/user/[userId] - Update a user
export async function PUT(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { id, userId } = await params
    const body = await request.json()

    const result = await prisma.scheduleUser.update({
      where: {
        id: parseInt(userId, 10),
      },
      data: _.omit(body, 'schedule', 'id', 'scheduleId'),
      include: {
        schedule: true,
      },
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    )
  }
}
