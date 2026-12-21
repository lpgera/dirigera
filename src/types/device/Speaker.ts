import type {
  CommonDeviceAttributes,
  Device,
  IdentifiableDeviceAttributes,
} from './Device.ts'
import type { MusicPlayItem } from '../Music.ts'

export interface SpeakerAttributes
  extends CommonDeviceAttributes, IdentifiableDeviceAttributes {
  playback:
    | 'playbackIdle'
    | 'playbackPlaying'
    | 'playbackPaused'
    | 'playbackNext'
    | 'playbackPrevious'
    | 'playbackBuffering'
  playbackLastChangedTimestamp: string
  playbackAudio: {
    serviceType?: string
    providerType?: string
    playItem?: MusicPlayItem
    nextPlayItem?: {
      title: string
      artist: string
      album: string
    }
    playlist?: {
      id: string
      playItems?: MusicPlayItem[]
      title: string
    }
  }
  playbackPosition: {
    position: number
    timestamp: string
  }
  playbackAvailableActions: {
    crossfade: boolean
    pause: boolean
    repeat: string[]
    seek: boolean
    shuffle: boolean
    playbackNext: boolean
    playbackPrev: boolean
  }
  playbackModes: {
    crossfade: boolean
    repeat: 'off' | 'playItem' | 'playlist'
    shuffle: boolean
  }
  volume: number
  isMuted: boolean
  audioGroup: string
}

export interface Speaker extends Device {
  type: 'speaker'
  deviceType: 'speaker'
  attributes: SpeakerAttributes
  isHidden: boolean
}
