export interface AdaptiveProfile {
  id: string
  name: string
  adaptiveSchedule: {
    startTime: string
    lightLevel: number
    colorTemperature: number
  }[]
}
