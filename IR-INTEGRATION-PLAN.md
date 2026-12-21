# Event2Action IR integration plan

The ESPHome IR receiver and [YAML adapter](examples/adapters/esphome-ir-event-adapter.yaml) already work on the Home Assistant test instance. Use that setup as the baseline for testing native IR support.

**First milestone** — Learn, save and match IR buttons directly in E2A using the current firmware. Test replay comes next and requires a firmware change.

| Phase | Work | Repository |
|---|---|---|
| 1 | [Native IR reception](#1-native-ir-reception) | ha-event2action |
| 2 | [Storage and matching](#2-storage-and-matching) | ha-event2action |
| 3 | [Learning card](#3-learning-card) | ha-event2action |
| 4 | [Raw transmission action](#4-raw-transmission-action) | IR-Transceiver |
| 5 | [Test replay and device resolution](#5-test-replay-and-device-resolution) | ha-event2action |
| 6 | [Testing and documentation](#6-testing-and-documentation) | Both |

## 1. Native IR reception

Add a built-in IR adapter alongside RF433 and ZHA.

- Listen for `esphome.ir_received` events with `source: ir`.
- Add an enable/disable switch to the integration options.
- Normalize each valid capture into one `event2action_bus` event.
- Exclude undecoded signals with empty codes from normal matching.
- Preserve the receiver identity and replay data through event processing.

**Switching over on the test instance** — Disable the YAML automation before enabling native reception. Running both can trigger actions twice. Keep the automation available for rollback. No MQTT setup is required.

## 2. Storage and matching

The [runtime](custom_components/event2action/runtime.py) currently copies only selected fields into the last event. The [storage backend](custom_components/event2action/storage.py) already preserves extra mapping metadata. Carry the fields below through learning, editing, saving, export and restore.

| Field | Example | Purpose |
|---|---|---|
| `source` | `ir` | Identify the event source |
| `proto` | `NEC` | Preserve the decoder's protocol string from `protocol` |
| `code` | `0x00FF:0x16E9` | Match the complete decoded code |
| `command` | `0x16E9` | Display the decoded command when available |
| `device_ieee` | `aabbccddeeff` | Identify the physical receiver by MAC address |
| `transceiver` | `Living Room` | Identify a logical receiver across hardware replacements |
| `device_id` | Home Assistant device registry ID | Locate the originating device in Home Assistant |
| `raw` | `9000,-4500,560,...` | Store the complete signed timing sequence in microseconds |
| `carrier_hz` | `38000` | Store the configured carrier frequency for replay |

Keep all additional fields optional. Existing RF433, ZHA and custom mappings should continue working without migration. Missing replay data should never prevent normal matching.

### Proposed matching rules

The working YAML adapter includes the receiver MAC in the match key.

```yaml
proto: ir_nec
code: "aabbccddeeff/0x00FF:0x16E9"
```

For native reception, keep the physical receiver separate from the decoded code.

```yaml
source: ir
proto: NEC
code: "0x00FF:0x16E9"
transceiver: Living Room
device_ieee: aabbccddeeff
```

| Matching fields | Behaviour |
|---|---|
| Protocol and code | Preserve existing matching across sources |
| Protocol, code and source | Restrict the mapping to IR |
| Protocol, code, source and transceiver | Restrict the mapping to a specific room |

Treat blank optional filters as wildcards. Prefer the most specific active match and preserve existing map order for ties. Keep captured receiver information separate from the user's choice to restrict a mapping to a room. Receiving the same code elsewhere should never silently change a saved replay destination.

**Compatibility decision before switching over** — Existing IR mappings learned with the YAML adapter use different keys. Provide a compatibility lookup or an explicit conversion before relying on native reception for those mappings. Verify that only one action runs when both formats match.

## 3. Learning card

Extend the [learning card](src/e2a-learning-card.js) to show IR details when relevant. Keep the existing workflow for other sources.

```text
┌──────────────────────────────────────────┐
│ Last received event                      │
│                                          │
│ Source          IR                       │
│ Transceiver     Living Room              │
│ Protocol        NEC                      │
│ Code            0x00FF:0x16E9            │
│ Command         0x16E9                   │
│                                          │
│ Name            [ Samsung TV Power    ]  │
│                                          │
│ ▸ Technical details                      │
│                                          │
│ [ Test replay ]       [ Learn / Save ]   │
└──────────────────────────────────────────┘
```

- Show the MAC address, HA device ID, carrier frequency, raw timings and replay availability under **Technical details**.
- Let users choose whether matching is restricted to the receiving room.
- Preserve saved metadata when editing a name or action.
- Once replay is implemented, offer **Test replay** for the latest capture and saved IR mappings. Explain why replay is unavailable when required information is missing.

**First milestone check** — Learn a button, assign an action, save it and restart Home Assistant. Verify that the button still triggers the action once and that the stored waveform survives. No firmware update is needed for this check.

## 4. Raw transmission action

The IR Transceiver dashboard replays captures from temporary device history. A saved E2A mapping must also work after the capture expires or the device restarts.

Add an ESPHome action that accepts a complete signed timing sequence and carrier frequency. Validate both inputs before transmitting. Start with one frame per request. The current capture format does not preserve gaps between frames.

## 5. Test replay and device resolution

```text
Learning card → E2A backend → ESPHome action → IR transmitter
                 │
                 └─ Resolve destination and validate waveform
```

- Use the transceiver label as the logical destination. Use the HA device ID and MAC address to identify the physical device.
- Detect duplicate labels, offline devices and missing destinations. Block ambiguous transmissions and explain the problem.
- Allow replacement hardware to take over the same label once the destination is unambiguous.
- Enable replay only for supported IR captures with valid timings, carrier frequency and a known destination.
- Prevent a replay picked up by a receiver from triggering mapped actions. Test with multiple receivers.
- Report whether the transmission request succeeded or failed. A successful request alone cannot confirm that the appliance responded.

## 6. Testing and documentation

Add automated coverage for normalization, matching, persistence and card behaviour. Use the HA test instance and physical hardware for the end-to-end checks below.

| Check | Expected result |
|---|---|
| Existing RF433, ZHA and custom mappings | Continue working unchanged |
| Native IR reception with YAML automation disabled | One bus event per valid incoming capture |
| Existing YAML-learned IR mapping | Continues working through compatibility handling or conversion |
| Undecoded signal with empty code | No mapped action runs |
| Learn, rename and save an IR button | All capture metadata survives |
| Same remote in two rooms | Room-specific mapping wins over a general match |
| Missing replay information | Normal matching works and replay is disabled |
| Export and restore | Replay data and matching preferences survive |
| Restart HA and the transceiver | Saved waveform remains replayable |
| Replace the transceiver using the same label | Saved mappings remain usable |
| Duplicate labels or unavailable destination | Replay is blocked with an explanation |
| Replay with multiple receivers listening | No unintended mapped action runs |

Document native setup, the YAML transition, room matching, firmware requirements and replay limitations in both projects as appropriate.

### Follow-up for discussion — Cancel prompts on unchanged mappings

Reported during testing: opening an existing mapping and clicking **Cancel** can show a discard-changes confirmation even when the user made no edits.

- Check whether automatically populated capture metadata marks the draft as changed. Compare opening through learning mode and through search.
- Discuss how to handle metadata-only changes. Verify that cancelling an unchanged mapping closes it without prompting and that deliberate unsaved edits still trigger confirmation.

### Deferred work

#### Shared replay support for IR and RF433

Implement IR first. Design the replay interface so RF433 can use the same controls later. RF433 transmission is outside the current scope.

- Keep source, transceiver label, protocol and code common to both sources. Reuse **Replay only**, **Test replay** and the search filter for compatible transmitters.
- Let each source handler declare its capabilities, validate its capture data and send the command. Use those capabilities to decide which controls to show instead of checking for IR throughout the UI.
- Keep **Technical details** read-only. Consider a separate, clearly visible **Transmission settings** section for editable destination, repeat count and repeat interval. Show only settings supported by the selected transmitter. Keep the original capture identity when choosing a different destination.

| Handler | Source-specific data to consider |
|---|---|
| IR | Raw timings, carrier frequency and protocol-specific repeat frames |
| RF433 | RC-Switch protocol, bit length, pulse length and, where supported, radio frequency and modulation |

Before adding RF433 replay, check which fields the receiver already reports and which the transmitter needs. Existing receive-only mappings should continue to work without transmission data.

**IR transmission repeats** — Keep the initial replay implementation single-frame and Technical details read-only. Revisit repeat count and the interval between frame starts later. Decide where editable replay settings should appear so users can find them without opening a collapsed section of capture data. Keep transmission settings independent of receiver repeat suppression.

General-purpose remote control dashboards, MQTT support, Pronto conversion, protocol-specific transmission and automation-driven IR transmission are outside the proposed first release.
