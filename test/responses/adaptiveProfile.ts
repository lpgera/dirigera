import type { AdaptiveProfile } from '../../src/index.ts'

export const adaptiveProfile: AdaptiveProfile = {
  id: '00000000-0000-0000-0000-000000000000',
  adaptiveSchedule: [
    {
      startTime: '08:20',
      lightLevel: 1,
      colorTemperature: 2700,
    },
    {
      startTime: '08:50',
      lightLevel: 100,
      colorTemperature: 2700,
    },
    {
      startTime: '20:00',
      lightLevel: 100,
      colorTemperature: 2700,
    },
    {
      startTime: '22:00',
      lightLevel: 1,
      colorTemperature: 3000,
    },
  ],
  name: 'Adaptive profile',
}
