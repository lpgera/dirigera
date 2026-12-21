import type { CommonEventProperties } from './Event.ts'
import type { AdaptiveProfile } from '../AdaptiveProfile.ts'

export type AdaptiveProfileCreatedEvent = {
  type: 'adaptiveProfileCreated'
  data: AdaptiveProfile
} & CommonEventProperties
