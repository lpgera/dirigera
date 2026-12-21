import type { CommonEventProperties } from './Event.ts'

export type AdaptiveProfileDeletedEvent = {
  type: 'adaptiveProfileDeleted'
  data: {
    id: string
  }
} & CommonEventProperties
