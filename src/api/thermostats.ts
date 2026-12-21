import type { Got } from 'got'
import type { Device } from '../types/device/Device.ts'
import type { Thermostat } from '../types/device/Thermostat.ts'

export default (got: Got) => {
  return {
    async list() {
      const devices = await got.get(`devices`).json<Device[]>()
      return devices.filter(
        (d): d is Thermostat => d.deviceType === 'thermostat'
      )
    },

    async get({ id }: { id: string }) {
      const device = await got.get(`devices/${id}`).json<Device>()
      if (device.deviceType !== 'thermostat') {
        throw new Error('The requested device is not a thermostat')
      }
      return device as Thermostat
    },

    async setTemperatureSetPoint({
      id,
      thermostatTemperatureSetPoint,
    }: {
      id: string
      thermostatTemperatureSetPoint: number
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                thermostatTemperatureSetPoint,
              },
            },
          ],
        })
        .json()
    },

    async setKeypadLockout({
      id,
      thermostatKeypadLockout,
    }: {
      id: string
      thermostatKeypadLockout: Thermostat['attributes']['thermostatKeypadLockout']
    }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                thermostatKeypadLockout,
              },
            },
          ],
        })
        .json()
    },
  }
}
