import type { Got } from 'got'
import type { Device } from '../types/device/Device.ts'

export default (got: Got) => {
  return {
    async list() {
      return await got.get(`devices`).json<Device[]>()
    },

    async get({ id }: { id: string }) {
      return await got.get(`devices/${id}`).json<Device>()
    },

    async delete({ id }: { id: string }) {
      await got.delete(`devices/${id}`)
    },

    async setCustomName({
      id,
      customName,
    }: {
      id: string
      customName: string
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                customName,
              },
            },
          ],
        })
        .json()
    },

    async setAttributes({
      id,
      attributes,
      transitionTime,
    }: {
      id: string
      attributes: Partial<Device['attributes']>
      transitionTime?: number
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes,
              transitionTime,
            },
          ],
        })
        .json()
    },

    async setAttributesForAll({
      deviceType,
      attributes,
      transitionTime,
    }: {
      deviceType: Device['deviceType']
      attributes: Partial<Device['attributes']>
      transitionTime?: number
    }) {
      await got
        .patch(`devices/all`, {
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

    async startIdentifying({ id }: { id: string }) {
      await got
        .put(`devices/${id}/identify`, {
          json: {
            period: 30,
          },
        })
        .json()
    },

    async stopIdentifying({ id }: { id: string }) {
      await got
        .put(`devices/${id}/identify`, {
          json: {
            period: 0,
          },
        })
        .json()
    },

    async startMatterSharing({ id }: { id: string }) {
      return await got
        .put(`devices/${id}/matter/sharing`)
        .json<{ setupCode: string; qrCode: string }>()
    },
  }
}
