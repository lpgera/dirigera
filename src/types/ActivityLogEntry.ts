import type { Device } from './device/Device.ts'

export interface ActivityLogEntry {
  id: string
  name: string
  deviceType: Device['deviceType']
  deviceId: string
  timestamp: string
  value?: boolean | number | string
}
