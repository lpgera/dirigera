import type { Got } from 'got'
import type { AdaptiveProfile } from '../types/AdaptiveProfile.ts'
import type { Home } from '../types/Home.ts'

export default (got: Got) => {
  return {
    async list() {
      const home = await got.get(`home`).json<Home>()
      return home.adaptiveProfiles
    },

    async create({
      name,
      adaptiveSchedule,
    }: Pick<AdaptiveProfile, 'name' | 'adaptiveSchedule'>) {
      return await got
        .post(`adaptive-profiles`, {
          json: {
            // The hub only includes the id in the response if it is provided by the client
            id: crypto.randomUUID(),
            name,
            adaptiveSchedule,
          },
        })
        .json<{ id: string }>()
    },

    async delete({ id }: { id: string }) {
      await got.delete(`adaptive-profiles/${id}`)
    },

    async update({ id, name, adaptiveSchedule }: AdaptiveProfile) {
      await got
        .put(`adaptive-profiles/${id}`, {
          json: {
            id,
            name,
            adaptiveSchedule,
          },
        })
        .json()
    },
  }
}
