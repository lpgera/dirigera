import type { Got } from 'got'
import type { ActivityLogEntry } from '../types/ActivityLogEntry.ts'

export default (got: Got) => {
  return {
    async list({
      deviceId,
      limit,
    }: { deviceId?: string; limit?: number } = {}) {
      return await got
        .get(`activitylog`, {
          searchParams: {
            deviceId,
            limit,
          },
        })
        .json<ActivityLogEntry[]>()
    },
  }
}
