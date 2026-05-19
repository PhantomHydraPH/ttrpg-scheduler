import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import _ from 'lodash'

type Params = Promise<{ id: string }>

// GET /api/schedule/[id] - Get schedule by ID
export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { id } = await params
    const schedule = await prisma.schedule.findFirstOrThrow({
      where: {
        id: parseInt(id, 10),
      },
      include: {
        users: true,
      },
    })

    return NextResponse.json(schedule)
  } catch (error) {
    console.error('Error fetching schedule:', error)
    return NextResponse.json(
      { error: 'Schedule not found' },
      { status: 404 }
    )
  }
}

// PUT /api/schedule/[id] - Update schedule
export async function PUT(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const result = await prisma.schedule.update({
      where: {
        id: parseInt(id, 10),
      },
      data: _.omit(body, 'users', 'id'),
      include: {
        users: true,
      },
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error updating schedule:', error)
    return NextResponse.json(
      { error: 'Failed to update schedule' },
      { status: 500 }
    )
  }
}
