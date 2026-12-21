import type { CommonEventProperties } from './Event.ts'

export type RemotePressEvent = {
  type: 'remotePressEvent'
  data: {
    id: string
    label?: string
    clickPattern: 'singlePress' | 'doublePress' | 'longPress'
  }
} & CommonEventProperties
