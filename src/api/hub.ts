import type { Got } from 'got'
import type { Hub } from '../types/device/Hub.ts'
import type { MatterBridge } from '../types/MatterBridge.ts'

export default (got: Got) => {
  return {
    async status() {
      return await got.get(`hub/status`).json<Hub>()
    },

    async checkFirmwareUpdate() {
      await got.put(`hub/ota/check`).json()
    },

    async installFirmwareUpdate() {
      await got.put(`hub/ota/update`).json()
    },

    async startPairing({ id }: { id: string }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                permittingJoin: true,
              },
              period: 600,
            },
          ],
        })
        .json()
    },

    async stopPairing({ id }: { id: string }) {
      await got
        .patch(`devices/${id}`, {
          json: [
            {
              attributes: {
                permittingJoin: false,
              },
              period: 0,
            },
          ],
        })
        .json()
    },

    async matterBridgeStatus() {
      return await got.get(`hub/matter-bridge`).json<MatterBridge>()
    },

    async startMatterBridgePairing() {
      return await got
        .put(`hub/matter-bridge/pairing`, {
          json: {
            timeout: 300,
          },
        })
        .json<MatterBridge>()
    },
  }
}
