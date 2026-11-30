# Changelog

All notable changes to Event2Action are documented in this file.

## v0.3.2

### Fixed

- Aligned the integration manifest version with the GitHub release tag.

## v0.3.1

### Changed

- Added marketplace tag and other small changes to the documentation.
- Added Tasmota RCSwitch adapter

## v0.3.0

### Breaking changes and upgrading

- Event2Action is now a Home Assistant integration with a bundled learning card,
  replacing the YAML package and standalone card. Requires Home Assistant
  **2026.11 or newer** and an administrator account.
- Maps and undo backups are stored locally in Home Assistant. MQTT is no longer
  required by Event2Action itself; MQTT-based event sources still need it.
- Before upgrading, export your map, remove the old YAML package and standalone
  card resource, and restart Home Assistant. Install the integration, then use
  **Import Map**. Keep your original export and custom dashboard configuration.
  See the [upgrade guide](QUICKSTART.md#upgrade-an-existing-installation).
- Old undo history does not transfer. A new installation starts with learning
  off, events unblocked, and a 60-second blocking duration. 

### Added

- **Event2Action sidebar** with saved card settings, plus optional dashboard cards.
- **Find & edit mappings**: browse and search saved mappings without pressing a
  remote button. Search selected fields and filter by active/inactive status.
- **Test action**: try the current action before saving, including unsaved
  changes. Explicit tests also work while events are blocked or the mapping is
  disabled, with success or error feedback in the editor.
- Integration settings for built-in RF433/ZHA adapters, the RF433 event name,
  sidebar visibility, and toggle repeat suppression.
- Copy-and-edit adapter examples for Zigbee2MQTT, Matter, Tasmota RF Bridge,
  OpenMQTTGateway, Shelly Button1, Shelly BLU RC Button 4, and Flic. These examples
  still need physical device testing; see the [adapter guide](examples/adapters/EXAMPLES_README.md).
- Compact/full-width card control and collapsible service-data settings that
  remember their state in the browser.

### Changed

- Learning and event blocking are shared across sidebar and dashboard cards.
  Switching views preserves the session; closing the last card ends learning
  and, when auto-unblock is enabled, clears blocking after a short grace period.
- Repeated toggle events are suppressed per mapping for 500 ms by default,
  preventing repeated radio packets from immediately toggling a device back.
  The interval is configurable; other actions are unaffected.
- When mappings share the same protocol/code, the first **enabled** mapping runs.
- Imports validate entries before replacing the map. Save failures preserve the
  previous map, and simultaneous edits report conflicts instead of silently
  losing changes.
- Refreshed and shortened setup, editor, adapter, and migration documentation,
  including search and action-testing instructions.

## v0.2.0 — changes from v0.1.3-beta

### Breaking changes

- Replaced the event and mapping field `pressed`/`button` with `command`.
- Changed ZHA mapping codes from the legacy numeric format to
  `<full-ieee-without-separators>-<endpoint>-<command>`.
- Existing v0.1.3-beta ZHA mappings must be migrated or learned again before they
  can be used with v0.2.0.

### Added

- Added `device_ieee` to normalized events, the last-event store, and saved
  mappings. The value is retained internally and is not displayed in the
  learning UI.
- Added an optional, case-insensitively unique friendly name (`name`) for each
  mapping. Friendly names are stored for organization and future functionality.
- Added optional logging for ignored, incomplete ZHA events through the
  `input_boolean.zha_ignored_event_logging` helper.
- Added a standalone v0.1.3-beta to v0.2.0 mapping migration utility:
  `migration/migrate-v0.1.3-to-v0.2.0.js`.
- Added native Windows Open and Save As dialogs to the migration utility when
  input or output paths are omitted.

### Changed

- ZHA codes now include the device's complete IEEE address instead of a decimal
  representation of its final three bytes.
- ZHA commands are normalized by removing the `remote_button_` prefix.
- The mapping editor's **Button** field is now **Command** and is prefilled from
  incoming `command` data, with legacy `pressed` data accepted as a fallback.
- New and edited mappings save `command` only; the legacy `button` property and
  temporary `temp` data are removed on save.
- The learning card displays the incoming command and a mapping's friendly name
  when available.
- The RF433 feeder now forwards `device_ieee` and `command` in its normalized
  event data.

### Migration

- The migration utility adds missing `device_ieee` values, renames `button` to
  `command`, removes temporary data, and rebuilds legacy ZHA codes.
- Existing matching IEEE addresses are reused where possible; otherwise the
  utility prompts for the sniffer or complete ZHA device address.
- Generated legacy ZHA button values are converted as follows:

  | v0.1.3-beta value | v0.2.0 value |
  |---|---|
  | `<endpoint>-press` | `short_press` |
  | `<endpoint>-dblPress` | `double_press` |
  | `<endpoint>-longPress` | `long_press` |
  | `<endpoint>-unknown` | `unknown` |

- Migration writes a separate JSON file and never modifies the source export or
  the active Home Assistant mapping.
