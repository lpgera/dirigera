# Changelog

## [Unreleased](https://github.com/lpgera/dirigera/compare/v2.2.1...HEAD)

- Add support for `motionSensor` scene triggers.
- Add missing room icons (`rooms_band_aid`, `rooms_fire_extinguisher`, `rooms_medic`) and scene icons
  (`scenes_cold_drink_contents`, `scenes_flame`, `scenes_snowflake`).
- Add the `notConfigured` control mode and the `relativePosition` attribute to controllers.
- Add the `sunPosition` attribute to the hub and `label` to the `remotePressEvent` event.
- Fix the outlet examples in the README, which used `client.outlet` instead of `client.outlets`.

## [2.2.1](https://github.com/lpgera/dirigera/compare/v2.2.0...v2.2.1) - 2026-12-21

- Update vulnerable dependency.

## [2.2.0](https://github.com/lpgera/dirigera/compare/v2.1.0...v2.2.0) - 2026-12-21

- Add support for adaptive lighting profiles by introducing the `client.adaptiveProfiles` API, the `AdaptiveProfile`
  type and the `adaptiveProfileCreated`, `adaptiveProfileUpdated` and `adaptiveProfileDeleted` events.
- Add methods for applying adaptive profiles to lights, device sets and rooms, and for setting the `deviceOnBehavior`
  attribute of lights.
- Add support for `commands` and `undoAllowedDuration` when creating and updating scenes.
- Extend the `Scene` type with the `windDownScene` type, the `startAdaptiveLight` and `playPlayItem` commands, all
  built-in audio clips, and the `delay`, `conditions`, `edgeTrigger` and additional notification types of event triggers.
- Add support for LILJEBAGGE thermostats by introducing the `client.thermostats` API and the `Thermostat` type.
- Add `client.devices.delete` for removing devices.
- Add `client.devices.setAttributesForAll` for controlling all devices of a type.
- Add `client.hub.startPairing` and `client.hub.stopPairing`.
- Add `client.speakers.playAudioClip` and the `AudioClipName` type.
- Add `client.speakers.setPlaybackAudio`, `client.speakers.setPlaybackModes` and `client.speakers.setAudioGroup` for
  playing favorites and playlists, setting shuffle, repeat and crossfade, and grouping speakers.
- Add stricter typing for the `repeat` playback mode of speakers.
- Add `client.devices.startMatterSharing` for sharing Matter devices with other ecosystems.
- Add `client.hub.matterBridgeStatus`, `client.hub.startMatterBridgePairing` and the `MatterBridge` type.
- Add `client.controllers.setTargets` for linking remotes to devices.
- Add support for the activity log by introducing the `client.activityLog` API and the `ActivityLogEntry` type.
- Update dependencies.

## [2.1.0](https://github.com/lpgera/dirigera/compare/v2.0.2...v2.1.0) - 2026-11-22

- Add support for GRILLPLATS plugs by introducing the `client.electricalSensors` API and the `ElectricalSensor`
  type, including the `currentVoltage`, `currentAmps`, `currentActivePower`, `currentAcFrequency` and
  `totalEnergyConsumed` attributes.
- Update dependencies.

## [2.0.2](https://github.com/lpgera/dirigera/compare/v2.0.1...v2.0.2) - 2026-09-13

- Fix missing water and occupancy sensor attributes in the generic Device type.

## [2.0.1](https://github.com/lpgera/dirigera/compare/v2.0.0...v2.0.1) - 2026-09-09

- The package now declares an `exports` field, deep imports into the build output are no longer supported.
- Only the `dist` directory and the changelog are published to npm, instead of the whole repository.
- Fix mDNS discovery resolving to a link-local IPv6 address, which is not routable and cannot be connected to.
- Use a cryptographically secure random source when generating the code verifier during authentication.
- Websocket security and concurrency fixes.
- Update dependencies.

## [2.0.0](https://github.com/lpgera/dirigera/compare/v1.8.2...v2.0.0) - 2026-06-28

- Breaking: The package is now published as ESM only. Using with require from CommonJS modules is still possible with modern runtimes.
- Breaking: The minimum supported Node.js version is now 22.
- Update dependencies.

## [1.8.2](https://github.com/lpgera/dirigera/compare/v1.8.1...v1.8.2) - 2026-06-28

- Update dependencies.

## [1.8.1](https://github.com/lpgera/dirigera/compare/v1.8.0...v1.8.1) - 2026-06-02

- Update dependencies.
- Add stricter typing for currently active adaptiveProfile of lights.
- Update blinds documentation.

## [1.8.0](https://github.com/lpgera/dirigera/compare/v1.7.0...v1.8.0) - 2026-01-05

- Add BILRESA control mode changing endpoint.
- Fix Hub types.
- Fix Light types.
- Fix Scene types.
- Fix Music types.

## [1.7.0](https://github.com/lpgera/dirigera/compare/v1.6.0...v1.7.0) - 2025-12-27

- Add support for the BILRESA dual button remote, including blind and shortcut control modes.
- Add MYGGSPRAY occupancy sensor and light sensor support.

## [1.6.0](https://github.com/lpgera/dirigera/compare/v1.5.0...v1.6.0) - 2025-12-23

- Add TIMMERFLOTTE and ALPSTUGA environmentSensor support.
- Add support for genericSwitch device type and the BILRESA scroll wheel remote.

## [1.5.0](https://github.com/lpgera/dirigera/compare/v1.4.0...v1.5.0) - 2025-11-23

- Add new `remotePressEvent` event type with three supported click patterns: `singlePress`, `doublePress` and
  `longPress`. Currently, not all remotes support all three events.
- Add notice to `.setAttributes()` functions in docs about some attributes not being able to combined with each other.
- Update dependencies.

## [1.4.0](https://github.com/lpgera/dirigera/compare/v1.3.0...v1.4.0) - 2025-04-20

- Add support for BADRING water sensors by introducing the `client.waterSensors` API and the `WaterSensor` type
  including the `waterLeakDetected` attribute.
- Verify the HTTPS certificate of the hub for better security.

## [1.3.0](https://github.com/lpgera/dirigera/compare/v1.2.0...v1.3.0) - 2024-12-10

- Add startupOnOff startToggle mode for lights and outlets.
- Update dependencies.

## [1.2.0](https://github.com/lpgera/dirigera/compare/v1.1.0...v1.2.0) - 2024-10-20

- Add support for VALLHORN's light sensor functionality by introducing the `client.lightSensors` API and the
  `LightSensor` type, including the `illuminance` attribute.

## [1.1.0](https://github.com/lpgera/dirigera/compare/v1.0.0...v1.1.0) - 2024-10-02

- Add support for INSPELNING plug, including energy measurement attributes, child lock and status light toggle.

## [1.0.0](https://github.com/lpgera/dirigera/releases/tag/v1.0.0) - 2024-08-24

First stable release.
