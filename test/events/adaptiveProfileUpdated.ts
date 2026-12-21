import type { AdaptiveProfileUpdatedEvent } from '../../src/index.ts'

const event: AdaptiveProfileUpdatedEvent = {
  id: '00000000-0000-0000-0000-000000000000',
  source: 'hub',
  time: '2000-01-01T00:00:00.000Z',
  specversion: '1.1.0',
  type: 'adaptiveProfileUpdated',
  data: {
    id: '00000000-0000-0000-0000-000000000000',
    name: 'Adaptive profile',
    adaptiveSchedule: [
      {
        startTime: '08:00',
        lightLevel: 50,
        colorTemperature: 2700,
      },
      {
        startTime: '20:00',
        lightLevel: 10,
        colorTemperature: 2200,
      },
    ],
  },
}

event
