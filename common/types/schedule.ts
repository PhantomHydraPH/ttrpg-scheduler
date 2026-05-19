export enum ScheduleGranularity {
  FIFTEENMINUTES = 'FIFTEENMINUTES',
  THIRTYMINUTES = 'THIRTYMINUTES',
  THIRTYMIN = 'THIRTYMIN',
  ONEHOUR = 'ONEHOUR',
}

export interface Schedule {
  id: number
  name: string
  granularity: ScheduleGranularity
  inviteCode: string
  createdAt: string
  updatedAt: string
}
