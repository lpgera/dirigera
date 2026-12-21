import type { Got } from 'got'
import type { Device } from '../types/device/Device.ts'
import type { Light } from '../types/device/Light.ts'

export default (got: Got) => {
  return {
    async list() {
      const devices = await got.get(`devices`).json<Device[]>()
      return devices.filter((d): d is Light => d.type === 'light')
    },

    async get({ id }: { id: string }) {
      const device = await got.get(`devices/${id}`).json<Device>()
      if (device.type !== 'light') {
        throw new Error('The requested device is not a light')
      }
      return device as Light
    },

    async setIsOn({ id, isOn }: { id: string; isOn: boolean }) {
      await got
        .patch(`devices/${id}`, {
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

    async setLightLevel({
      id,
      lightLevel,
      transitionTime,
    }: {
      id: string
      lightLevel: number
      transitionTime?: number
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                lightLevel,
              },
              transitionTime,
            },
          ],
        })
        .json()
    },

    async setLightTemperature({
      id,
      colorTemperature,
      transitionTime,
    }: {
      id: string
      colorTemperature: number
      transitionTime?: number
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                colorTemperature,
              },
              transitionTime,
            },
          ],
        })
        .json()
    },

    async setLightColor({
      id,
      colorHue,
      colorSaturation,
      transitionTime,
    }: {
      id: string
      colorHue: number
      colorSaturation: number
      transitionTime?: number
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                colorHue,
                colorSaturation,
              },
              transitionTime,
            },
          ],
        })
        .json()
    },

    async setStartupOnOff({
      id,
      startupOnOff,
    }: {
      id: string
      startupOnOff: Light['attributes']['startupOnOff']
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                startupOnOff,
              },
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
        .patch(`devices/${id}`, {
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

    async setAdaptiveProfileForAll({
      adaptiveProfileId,
    }: {
      adaptiveProfileId: string | null
    }) {
      await got
        .patch(`devices/all`, {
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

    async setDeviceOnBehavior({
      id,
      deviceOnBehavior,
    }: {
      id: string
      deviceOnBehavior:
        | { behavior: 'adaptiveProfile'; profileId: string }
        | { behavior: 'lastValue' }
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                deviceOnBehavior,
              },
            },
          ],
        })
        .json()
    },
  }
}
