import type {
  CommonDeviceAttributes,
  Device,
  JoinableDeviceAttributes,
  OtaUpdatableDeviceAttributes,
} from './Device.ts'

export interface ThermostatAttributes
  extends
    CommonDeviceAttributes,
    JoinableDeviceAttributes,
    OtaUpdatableDeviceAttributes {
  thermostatTemperatureSetPoint: number
  thermostatLocalTemperature: number
  thermostatActivePreset: string
  thermostatActiveSchedule: string
  thermostatTemperatureDisplayMode: 'celsius' | 'fahrenheit'
  thermostatKeypadLockout:
    'noLockout' | 'lockout1' | 'lockout2' | 'lockout3' | 'lockout4' | 'lockout5'
  thermostatCalibrationStatus: 'notCalibrated' | 'inProgress' | 'calibrated'
  thermostatCalibrationError: 'noError' | 'mountingError' | 'needleStuck'
  batteryPercentage: number
}

export interface Thermostat extends Device {
  type: 'unknown'
  deviceType: 'thermostat'
  attributes: ThermostatAttributes
  isHidden: boolean
}
