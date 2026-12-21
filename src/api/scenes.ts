import type { Got } from 'got'
import type { Scene } from '../types/Scene.ts'

export default (got: Got) => {
  return {
    async list() {
      return await got.get(`scenes`).json<Scene[]>()
    },

    async get({ id }: { id: string }) {
      return await got.get(`scenes/${id}`).json<Scene>()
    },

    async trigger({ id }: { id: string }) {
      await got.post(`scenes/${id}/trigger`).json()
    },

    async undo({ id }: { id: string }) {
      await got.post(`scenes/${id}/undo`).json()
    },

    async create({
      info,
      type,
      actions,
      triggers,
      commands,
      undoAllowedDuration,
    }: Pick<Scene, 'info' | 'type' | 'actions' | 'triggers'> &
      Partial<Pick<Scene, 'commands' | 'undoAllowedDuration'>>) {
      return await got
        .post(`scenes`, {
          json: {
            info,
            type,
            actions,
            triggers,
            commands,
            undoAllowedDuration,
          },
        })
        .json<{ id: string }>()
    },

    async delete({ id }: { id: string }) {
      await got.delete(`scenes/${id}`)
    },

    async update({
      id,
      info,
      type,
      actions,
      triggers,
      commands,
      undoAllowedDuration,
    }: Pick<Scene, 'id' | 'info' | 'type' | 'actions' | 'triggers'> &
      Partial<Pick<Scene, 'commands' | 'undoAllowedDuration'>>) {
      await got
        .put(`scenes/${id}`, {
          json: {
            info,
            type,
            actions,
            triggers,
            commands,
            undoAllowedDuration,
          },
        })
        .json()
    },
  }
}
