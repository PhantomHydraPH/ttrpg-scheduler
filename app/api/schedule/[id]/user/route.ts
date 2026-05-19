import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'
import _ from 'lodash'
import { stripUser } from '@/lib/utils'
import { Availability } from 'common/types/availability-state'

type Params = Promise<{ id: string }>

// POST /api/schedule/[id]/user - Create a new user for a schedule
export async function POST(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, timezone, password } = body

    const baseUser = {
      scheduleId: parseInt(id, 10),
      name,
      timezone,
      availability: {
        weekly: _.times(7, () => _.times(96, () => Availability.Green)),
        exceptions: [],
      },
    }

    if (password) {
      const salt = crypto.randomBytes(128).toString('base64')
      const iterations = 10000
      const hash = crypto.pbkdf2Sync(password, salt, iterations, 64, 'sha512')

      const user = await prisma.scheduleUser.create({
        data: {
          ...baseUser,
          passwordHash: hash.toString(),
          passwordSalt: salt,
          passwordSaltIterations: iterations,
        },
      })

      return NextResponse.json(stripUser(user))
    } else {
      const user = await prisma.scheduleUser.create({
        data: baseUser,
      })

      return NextResponse.json(stripUser(user))
    }
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}

// GET /api/schedule/[id]/user - Get all users for a schedule
export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const { id } = await params
    const users = await prisma.scheduleUser.findMany({
      where: {
        scheduleId: parseInt(id, 10),
      },
    })

    return NextResponse.json(users)
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
