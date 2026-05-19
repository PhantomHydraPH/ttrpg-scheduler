import { ScheduleUser } from '@prisma/client'
import _ from 'lodash'
import { StrippedScheduleUser } from '../common/types/user'

export function stripUser(user: ScheduleUser): StrippedScheduleUser {
  return _.omit(user, 'passwordSalt', 'passwordSaltIterations', 'passwordHash')
}
