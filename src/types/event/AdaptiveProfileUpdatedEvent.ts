import type { CommonEventProperties } from './Event.ts'
import type { AdaptiveProfile } from '../AdaptiveProfile.ts'

export type AdaptiveProfileUpdatedEvent = {
  type: 'adaptiveProfileUpdated'
  data: AdaptiveProfile
} & CommonEventProperties
