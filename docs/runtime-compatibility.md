# Runtime behavior and migration compatibility

This is a developer reference for the current integration. For installation and everyday use, start with the [quick start](../QUICKSTART.md) and [editor reference](../e2a-mapping-editor-reference.md).

Behavior below is based on the implementation and local boundary tests. Those tests use Home Assistant doubles; they do not establish full compatibility in a running HA installation. Live release checks are tracked in the [migration plan](../INTEGRATION-MIGRATION-PLAN.md).

## Event normalization and matching

Sources: [`runtime.py`](../custom_components/event2action/runtime.py), [`storage.py`](../custom_components/event2action/storage.py), and [`e2a-learning-card.js`](../src/e2a-learning-card.js).

- Built-in adapters listen for `esphome.rf433` (configurable) and `zha_event`. Either adapter can be disabled without disabling custom `event2action_bus` events.
- RF433 uses `protocol`, falling back to `proto` when false-like. Missing protocol/code/device/command default to `unknown`, `0`, `0`, and an empty string respectively. Explicit nulls are not replaced by these absent-field defaults.
- ZHA requires non-null `device_ieee`, `endpoint_id`, and `command`. The code is `<full-ieee-without-separators>-<endpoint>-<command>`: the address is lowercased, and occurrences of `remote_button_` are removed from the command. Displayed command text is trimmed; code construction has no separate trimming step.
- The bus handler stringifies incoming protocol and code. Map entries must already contain nonempty string `proto` and `code` values; numeric map keys are rejected on import.
- Only protocol and code select the mapping, with case-sensitive comparison. Device, command, source, and raw payload are not additional matching keys.
- The first entry with matching protocol/code and boolean `active: true` runs. The editor prefers that entry too, falling back to the first inactive match for display. Duplicate entries retain their order.

Custom adapters should emit stable string keys. Changing their code format requires converting or relearning affected mappings. See the [adapter guide](../examples/adapters/EXAMPLES_README.md).

## Action execution

Source: `Runtime._receive`, `_drain`, and `execute_action` in `runtime.py`.

- Events run serially with a limit of ten outstanding events, including the running action. Overflow logs a warning and drops the incoming event.
- Accepted events update last-event data before the block/mapping checks. Blocking is checked when the event is processed. Learning is independent of action execution.
- The selected action receives the mapping's target entity and service data. Missing service data defaults to an empty object.
- For any `script.*` service, data without a `variables` key is wrapped in `variables`. Already wrapped data is passed through. Users must choose parameters supported by the particular script service.
- Action failures are logged; later queued events continue.
- Repeated `.toggle` actions for the same protocol/code/service/entity are suppressed within the configured interval (default 500 ms; 0 disables it). The interval uses event arrival time, so queued packets cannot toggle back after waiting for a service. Suppressed packets do not extend the window; last-event data still updates.
- **Test action** uses the same dispatch function with the editor's current values, including unsaved data. It bypasses event blocking and mapping enablement, and does not update storage, backups, last-event data, or repeat-suppression history. It may run alongside queued event actions.

## Learning, blocking, and card lifecycle

Sources: `Runtime.set_learning`, `subscribe`, `_auto_unblock`, and `block`; card backend subscription/lifecycle methods.

- Learning and blocking are shared by sidebar and dashboard cards. Each card owns its unsaved draft.
- Entering learning captures one session backup. A new event opens the editor only while learning is on and the draft is unlocked; later events do not replace the open draft.
- Search can open a saved mapping with learning off. Search is case-insensitive, matches any selected field, and supports all/active/inactive filters. No selected fields means all fields.
- Blocking uses a backend timer. A new request replaces the timer; explicit unblock clears it.
- After the last card subscription ends, learning ends after a three-second grace period. Blocking also clears if the last card has auto-unblock enabled. A reconnect during the grace period preserves both.
- Cards renew a 20-second subscription lease, so lost connections may take longer to trigger cleanup than an orderly exit.
- Learning and active blocking are cleared on HA restart. The saved blocking duration persists, initially 60 seconds; card YAML provides only a fallback before backend settings arrive.

## Storage, editing, and backups

Sources: [`storage.py`](../custom_components/event2action/storage.py), [`store.py`](../custom_components/event2action/store.py), [`websocket_api.py`](../custom_components/event2action/websocket_api.py), and card save/import/undo handlers.

- Maps, settings, revision, and session/step backups share one versioned HA Store document, `.storage/event2action.maps`. Runtime execution reads memory.
- Mutations are serialized and require the expected revision. Persistence is verified before activating the candidate state. Invalid input, revision conflicts, and save failures leave the previous map active. Unreadable storage fails setup rather than silently becoming an empty map.
- Imports require a JSON array of objects. Keys must be strings, `active` must be boolean when supplied, and `service_data` must be an object when supplied. Active mappings require an entity and `domain.service`. Incomplete inactive entries are allowed. Metadata and entry order are preserved.
- The editor trims friendly names and rejects another mapping's name after case-insensitive comparison. Import validation does not enforce friendly-name uniqueness.
- Saves replace entries with the same protocol/code key or append new entries. Deletes remove all entries with that key. Edited entries remove legacy `button`/temporary fields. The frontend's concatenated edit key can collide for custom protocol/code pairs containing colons; custom adapters should avoid ambiguous pairs.
- Every changed runtime map captures the previous map as the step backup in the same transaction. Import additionally captures the session backup. Entering learning captures the session backup even for an empty map.
- The UI offers step undo during learning after a change in that session, and session undo outside learning. Search edits with learning off do not capture a new session backup. Undo restores maps using current runtime settings.
- Export downloads the map array only; the UI refuses an empty-map export. Import replaces the map after confirmation and preserves the integration's current blocking duration. Card/integration options and undo history are excluded from map JSON exports.
- WebSocket commands and the sidebar require administrator access. Sidebar card configuration is stored in integration options; dashboard card configuration belongs to each dashboard card.

## Deliberate changes from the YAML/MQTT version

The archived [`legacy/event2action.yaml`](../legacy/event2action.yaml) is a source and rollback reference, not the current runtime.

| Area | Current integration behavior |
| --- | --- |
| Duplicate mappings | Runs the first active match; legacy selected the first entry even if inactive. |
| Toggle repeats | Uses configurable per-mapping suppression instead of a fixed queue delay. |
| Adapter queues | Normalizes immediately into one bounded bus queue; does not reproduce separate legacy adapter queues/drop windows. |
| Persistence | Uses validated, transactional HA storage and revision checks instead of MQTT map sensors and polling. |
| Learning transport | Uses backend subscriptions, without the old 255-character helper limit or browser-restored learning/countdown state. |
| Migration | Imports the current map only. Old undo history is excluded; a new installation starts at 60 seconds with learning and blocking off. |
| Legacy helpers | Does not recreate the old helpers or generic `script.temporary_toggle`; external callers need updating. |

Older v0.1.3-beta maps need the [conversion tool](../migration/README.md). Keep original exports for rollback and stop the old runtime before starting the integration.

## Verification

[`tests/test_backend.py`](../tests/test_backend.py) and [`tests/frontend.test.cjs`](../tests/frontend.test.cjs) cover local backend/frontend boundaries. Run `npm test` from the repository root.

Live HA verification must cover frontend loading, admin permissions, real service calls, source normalization, restart persistence, multi-view lifecycle, migration, and rollback. Unusual YAML native-type/null cases in legacy adapters also need live verification before claiming exact legacy parity.
