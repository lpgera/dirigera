import type { Got } from 'got'
import type { Room } from '../types/Room.ts'
import type { Device } from '../types/device/Device.ts'

export default (got: Got) => {
  return {
    async list() {
      return await got.get(`rooms`).json<Room[]>()
    },

    async get({ id }: { id: string }) {
      return await got.get(`rooms/${id}`).json<Room>()
    },

    async create({ name, icon, color }: Pick<Room, 'name' | 'icon' | 'color'>) {
      return await got
        .post(`rooms`, {
          json: {
            name,
            icon,
            color,
          },
        })
        .json<{ id: string }>()
    },

    async delete({ id }: { id: string }) {
      await got.delete(`rooms/${id}`)
    },

    async update({ id, name, icon, color }: Room) {
      await got
        .put(`rooms/${id}`, {
          json: {
            name,
            icon,
            color,
          },
        })
        .json()
    },

    async moveDevices({ id, deviceIds }: { id: string; deviceIds: string[] }) {
      await got
        .patch(`rooms/${id}/devices`, {
          json: {
            deviceIds,
          },
        })
        .json()
    },

    async setIsOn({
      id,
      deviceType,
      isOn,
    }: {
      id: string
      deviceType?: Device['deviceType']
      isOn: boolean
    }) {
      // the endpoint is inconsistent on the hub, it uses "set" instead of "room" like the other endpoints
      await got
        .patch(`devices/set/${id}`, {
          searchParams: {
            deviceType,
          },
          json: [
            {
              attributes: {
                isOn,
              },
            },
          ],
        })
        .json()
    },

    async setAttributes({
      id,
      deviceType,
      attributes,
      transitionTime,
    }: {
      id: string
      deviceType?: Device['deviceType']
      attributes: Partial<Device['attributes']>
      transitionTime?: number
    }) {
      await got
        .patch(`devices/room/${id}`, {
          searchParams: {
            deviceType,
          },
          json: [
            {
              attributes,
              transitionTime,
            },
          ],
        })
        .json()
    },

    async setAdaptiveProfile({
      id,
      adaptiveProfileId,
    }: {
      id: string
      adaptiveProfileId: string | null
    }) {
      await got
        .patch(`devices/room/${id}`, {
          searchParams: {
            deviceType: 'light',
          },
          json: [
            {
              adaptiveProfile:
                adaptiveProfileId === null
                  ? {}
                  : { id: adaptiveProfileId, active: true },
            },
          ],
        })
        .json()
    },
  }
}
