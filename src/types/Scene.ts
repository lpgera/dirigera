import type { Device } from './device/Device.ts'

interface CommonSceneTriggerProperties {
  id?: string
  type:
    | 'time'
    | 'sunriseSunset'
    | 'motionSensor'
    | 'controller'
    | 'app'
    | 'duration'
    | 'event'
    | 'other'
  triggeredAt?: string
  disabled?: boolean
  endTrigger?: SceneEndTrigger
  endTriggerEvent?: SceneEndTrigger
}

type SceneEndTrigger =
  | {
      type: 'duration'
      trigger: {
        duration: number
      }
    }
  | {
      type: 'time'
      trigger: {
        time: string
      }
    }
  | {
      type: 'sunriseSunset'
      trigger: {
        type: 'sunrise' | 'sunset'
        offset: number
      }
      nextTriggerAt?: string | null
    }

type TimeSceneTrigger = CommonSceneTriggerProperties & {
  type: 'time'
  trigger: {
    days?: string[]
    time: string
  }
  nextTriggerAt?: string
}

type SunriseSunsetSceneTrigger = CommonSceneTriggerProperties & {
  type: 'sunriseSunset'
  trigger: {
    days: string[]
    type: 'sunrise' | 'sunset'
    offset: number
  }
  nextTriggerAt?: string
}

type ControllerSceneTrigger = CommonSceneTriggerProperties & {
  type: 'controller'
  trigger: {
    days: string[]
    controllerType: 'shortcutController'
    clickPattern: 'singlePress' | 'doublePress' | 'longPress'
    buttonIndex: 0
    deviceId: string
  }
}

type AppSceneTrigger = CommonSceneTriggerProperties & {
  type: 'app'
}

interface SceneTriggerCondition {
  type: 'attribute'
  comparator: '==' | '!=' | '>' | '>=' | '<' | '<='
  attribute: {
    currentTemperature?: number
    currentRH?: number
    currentCO2?: number
    currentPM25?: number
    time?: string
    sunPosition?: 'sunUp' | 'sunDown'
  }
  deviceId: string
}

type EventSceneTrigger = CommonSceneTriggerProperties & {
  type: 'event'
  // The hub only accepts edgeTrigger here, but returns it inside the trigger object
  edgeTrigger?: boolean
  trigger: {
    days: string[]
    deviceId: string
    undo?: boolean
    filter: {
      // The value is null when it is evaluated by the conditions instead
      attribute: {
        [K in keyof Device['attributes']]?: Device['attributes'][K] | null
      }
    }
    delay?: { type: 'schedule'; duration: number } | { type: 'cancel' }
    conditions?: SceneTriggerCondition[]
    edgeTrigger?: boolean
    notifications?: {
      type:
        | 'opened'
        | 'closed'
        | 'openedLonger'
        | 'waterleak'
        | 'carbonDioxideAlert'
        | 'particulateMatterAlert'
        | 'humidityAbove'
        | 'humidityBelow'
        | 'temperatureAbove'
        | 'temperatureBelow'
    }[]
  }
}

type SceneTrigger =
  | TimeSceneTrigger
  | SunriseSunsetSceneTrigger
  | ControllerSceneTrigger
  | AppSceneTrigger
  | EventSceneTrigger

export interface Scene {
  id: string
  info: {
    name: string
    icon:
      | 'scenes_arrive_home'
      | 'scenes_book'
      | 'scenes_briefcase'
      | 'scenes_brightness_up'
      | 'scenes_broom'
      | 'scenes_cake'
      | 'scenes_clapper'
      | 'scenes_clean_sparkles'
      | 'scenes_cutlery'
      | 'scenes_disco_ball'
      | 'scenes_game_pad'
      | 'scenes_gift_bag'
      | 'scenes_gift_box'
      | 'scenes_headphones'
      | 'scenes_heart'
      | 'scenes_home_filled'
      | 'scenes_hot_drink'
      | 'scenes_ladle'
      | 'scenes_leaf'
      | 'scenes_leave_home'
      | 'scenes_moon'
      | 'scenes_music_note'
      | 'scenes_painting'
      | 'scenes_popcorn'
      | 'scenes_pot_with_lid'
      | 'scenes_speaker_generic'
      | 'scenes_spray_bottle'
      | 'scenes_suitcase'
      | 'scenes_suitcase_2'
      | 'scenes_sun_horizon'
      | 'scenes_tree'
      | 'scenes_trophy'
      | 'scenes_wake_up'
      | 'scenes_weights'
      | 'scenes_yoga'
  }
  type:
    | 'userScene'
    | 'customScene'
    | 'playlistScene'
    | 'wakeUpScene'
    | 'windDownScene'
  triggers?: SceneTrigger[]
  actions: {
    id?: string
    type: 'device' | 'deviceSet'
    enabled?: boolean
    deviceId?: string
    attributes: Partial<Device['attributes']>
  }[]
  commands: {
    id: string
    type: 'device'
    enabled?: boolean
    commands: (
      | {
          type: 'playAudioClipByName'
          playAudioClipName:
            | 'ikea://silence'
            | 'ikea://chimes/01_5_minutes_before_leaving_home'
            | 'ikea://chimes/02_dinner_a_clock_time_to_eat'
            | 'ikea://chimes/03_gaming_stop'
            | 'ikea://chimes/04_go_to_bed'
            | 'ikea://chimes/05_mama_is_coming_home'
            | 'ikea://notify/01_power_on'
            | 'ikea://notify/02_power_off'
            | 'ikea://notify/03_device_open'
            | 'ikea://notify/03_device_open_concat_delay_1'
            | 'ikea://notify/04_device_close'
            | 'ikea://notify/05_critical_alarm'
            | 'ikea://notify/05_critical_alarm_20'
            | 'ikea://notify/06_task_complete'
            | 'ikea://notify/07_feedback_positive'
            | 'ikea://notify/08_feedback_negative'
            | 'ikea://notify/09_notification'
            | 'ikea://notify/10_bt_search'
            | 'ikea://notify/11_bt_connected'
            | 'ikea://notify/12_bt_disconnect'
            | 'ikea://notify/13_alert'
            | 'ikea://notify/14_buttonpress1'
            | 'ikea://notify/15_buttonpress2'
            | 'ikea://notify/15_buttonpress3'
            | 'ikea://notify/15_buttonpress4'
            | 'ikea://wakeup/01_mellow_piano'
            | 'ikea://wakeup/02_active_arpeggio'
            | 'ikea://wakeup/03_nature_ambience'
            | 'ikea://wakeup/04_mellow_piano_alt_dynamics'
            | 'ikea://wakeup/05_alt_piano'
            | 'ikea://wakeup/06_ambient_angels'
            | 'ikea://wakeup/07_simple_rhythm'
            | 'ikea://wakeup/08_active_rhythm'
            | 'ikea://wakeup/09_wake_up_new'
          volume: number
        }
      | {
          type: 'transitionLight'
          duration: number
          startState: {
            lightLevel: number
            colorTemperature: number
            isOn: boolean
          }
          endState: {
            lightLevel: number
            colorTemperature: number
            isOn: boolean
          }
        }
      | {
          type: 'startAdaptiveLight'
          id: string
          active: boolean
        }
      | {
          type: 'playPlayItem'
          playbackItem: {
            playItemId: string
            shuffle?: boolean
            repeat?: 'off' | 'playItem' | 'playlist'
            crossfade?: boolean
          }
        }
    )[]
  }[]
  createdAt: string
  lastCompleted?: string
  lastTriggered?: string
  undoAllowedDuration: number
  lastUndo?: string
}
