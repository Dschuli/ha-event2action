# Integration migration status and release checks

Developer checklist for the move from the YAML/MQTT package to the Home Assistant integration. User instructions are in the [quick start](QUICKSTART.md); current runtime semantics are in the [compatibility reference](docs/runtime-compatibility.md).

## Implemented in this branch

- UI setup for one integration instance, with built-in RF433/ZHA adapters and a bundled sidebar/dashboard card.
- Local versioned storage for maps, blocking duration, revision, and new undo history. Writes are verified before the active state changes.
- Serial action execution, timed blocking, configurable toggle repeat suppression, and shared learning state.
- Administrator-only WebSocket commands, backend subscriptions, revision checks, JSON import/export, mapping search, and draft action testing.
- Sidebar card settings saved with the integration; dashboard cards retain their own configuration.
- Manual cutover and rollback instructions; old YAML package retained under `legacy/`.
- Local backend and frontend boundary tests. These use doubles and do not replace live Home Assistant validation.

Implementation sources are `custom_components/event2action/` and `src/`. `migration/` contains the separate converter for v0.1.3-beta maps. The current card no longer publishes maps to MQTT or polls map sensors.

## Migration scope

Use ordinary JSON export/import; no automatic MQTT import, legacy detection, migration wizard, or automatic rollback is implemented.

Only map entries transfer. Keep custom dashboard settings separately. Old session/step history does not transfer, and a new installation starts with a 60-second blocking duration, learning off, and events unblocked. Later imports preserve the integration's current duration.

The supported order is: export and back up HA, remove the old package/card resource, restart HA, install the integration, import, and test. Stop the integration before restoring the old runtime for rollback. Keep the original export: it does not contain later integration edits.

## Remaining live release checks

Record the HA version, device/source, and outcome for each check before claiming a stable migration release.

- [ ] Fresh installation on the documented minimum HA version (2026.11), without MQTT; setup, unload, restart, sidebar, and optional dashboard card.
- [ ] Bundled frontend loading/cache refresh with old standalone resources removed; hidden sidebar page remains accessible by URL.
- [ ] Administrator permissions and rejection of unauthorized API calls.
- [ ] Real RF433/ZHA events and representative custom adapters; exactly one action per intended press, including bursts and toggle repeats.
- [ ] Script variables, real service errors, queue overflow, blocking expiry, and recovery after failed actions.
- [ ] Learning, search editing, action testing before saving, and disabled/blocked action tests.
- [ ] View switching, multiple cards/browsers, connection loss/reconnect, and last-card cleanup with auto-unblock on/off.
- [ ] Map/settings persistence, corrupt/unsupported storage handling, save failure, and simultaneous edits.
- [ ] Session/step undo, imports of empty/invalid/current maps, and preservation of metadata/order.
- [ ] Full cutover from the legacy release and from a converted v0.1.3-beta export; new backup history and default duration.
- [ ] Manual rollback with the integration stopped, restoring the old release and original export.
- [ ] Resolve unusual legacy YAML type/null cases before claiming exact runtime parity.

Run `npm test` for the local boundary suite. Live checks remain pending unless results are recorded here or in release evidence.

## Distribution before publishing

- [ ] Verify current HACS/Marketplace integration packaging rules and migrate the existing Dashboard catalog entry.
- [ ] Change the **Adapter examples** branch URL in `src/e2a-navigation.js`, integration strings, and translations from `integration-migration` to the published branch, after the examples are available there.
- [ ] Rebuild matching frontend bundles with `npm run build` and package them with the backend.
- [ ] Add/verify release automation and integration/distribution CI validation.
- [ ] Publish beta instructions for fresh installs and upgrades. Publish stable after the live migration and rollback checks pass.
- [ ] Retain the old export-capable release, legacy package, conversion utility, and migration instructions.

Future storage changes need explicit version migrations. Do not silently change matching keys or overwrite unreadable data.
