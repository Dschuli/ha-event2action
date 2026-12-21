# Event2Action

[![Open in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Dschuli&repository=ha-event2action&category=integration)

### Learn and map any button or event to Home Assistant actions

Event2Action is the missing **button-learning layer for Home Assistant**. Use its visual learning interface to map **RF433 and IR remotes, Zigbee buttons, MQTT and ESPHome events**, or virtually any other Home Assistant event to actions—without creating a separate automation for every button.

<table>
  <tr>
    <td><img src="pictures/e2a-editor-learning-mode.png" alt="Event2Action learning mode with an active mapping editor" /></td>
  </tr>
</table>

A familiar remote can switch a modern plug, set a lighting scene, or run a script. Event2Action brings those mappings into one visual interface.

> Upgrading from the earlier YAML/MQTT version? Export your maps and follow the upgrade steps below before installing the integration.

## Map a button

1. Open Event2Action and enable learning.
2. Press a remote button.
3. Choose the target entity and action, and fill in any optional fields. Select **Test action** to try it, then **Save**.
4. Map more buttons or turn learning off.
5. Unblock events and test the remote buttons.

## What you can do

- Reuse RF433 and IR remotes, or connect Zigbee, Bluetooth, Wi-Fi, and Matter buttons through their Home Assistant integrations.
- Map presses, double presses, and holds to lights, plugs, scenes, scripts, and automations.
- Give mappings friendly names and configure service data in the visual editor.
- Use **Find & edit mappings** to search saved mappings by source, transceiver or other fields without pressing a remote button.
- Open **Technical details** to inspect receiver IDs and, for IR captures, the carrier frequency and raw timings. Expand **Raw timings** to copy the sequence in microseconds.
- Select **Replay only** to save an IR command without an entity or service. The capture needs a transceiver label, raw timings and a carrier frequency. Find saved commands under **Find & edit mappings → Status → Replay only**. Incoming presses never run these entries. IR transmission is still pending.
- Switching an existing action to **Replay only** keeps its action settings. To resume running the action, clear **Replay only**, turn on **Enabled** and save.
- Use **Test action** to try the current selections before saving.
- Block actions while learning, undo changes, and export or import maps as JSON.
- Use the sidebar interface or add Learning Cards to dashboards. Learning and event blocking are shared across views.

Mappings and backups are stored locally in Home Assistant. MQTT is needed only for sources that use it.

## Supported event sources

| Setup | Sources |
| --- | --- |
| Built in | ESPHome RF433 and ZHA |
| Example adapters | [ESPHome IR](examples/adapters/esphome-ir-event-adapter.yaml), Zigbee2MQTT, Matter, Sonoff RF Bridge and GPIO RC-Switch via Tasmota, OpenMQTTGateway, Shelly Button1, Shelly BLU RC Button 4, and Flic |
| Custom adapter | Other HA events, MQTT messages, and IR receivers with different event formats |

An adapter converts a button event into the code Event2Action learns. The examples guide has the full source list, IKEA guidance, and setup instructions. Copy-and-edit examples need testing on physical devices. [Browse adapter examples](examples/adapters/EXAMPLES_README.md)

For ESPHome RF433, the author's sniffer project provides an ESP32/CC1101 receiver covering many RCSwitch-compatible 433 MHz remotes, including models from Trust, Brennenstuhl, Intertechno, Elro, and similar systems. Compatibility depends on the model and protocol. [rf433-esphome-sniffer](https://github.com/Dschuli/rf433-esphome-sniffer)

## Install

Requires **Home Assistant 2026.11+**, an administrator account, and a working event source.

1. Open **Settings → Marketplace → Add from link** and enter `https://github.com/Dschuli/ha-event2action`.
2. Connect GitHub if prompted and choose **Integration** if asked for the type.
3. Open Event2Action's Marketplace page and select **Install**.
4. Restart Home Assistant if prompted. For a new setup, add **Event2Action** under **Settings → Devices & services → Add integration**.
5. Reload the browser and open **Event2Action** in the sidebar.

Catalog admission is pending; use the custom-repository link above in the meantime. If Event2Action is already configured from a manual installation, keep that setup, install through Marketplace, and restart Home Assistant. There is no need to add the integration or import your mappings again.

<details>
<summary>Manual installation alternative</summary>

Copy `custom_components/event2action/`, including `frontend/`, to `/config/custom_components/event2action/`. Restart Home Assistant, then follow steps 4–5 above to add and open the integration.

</details>

The integration loads the bundled card automatically; do not add a separate resource. For an optional dashboard view, follow [Add a dashboard panel view](QUICKSTART.md#optional-add-a-dashboard-panel-view).

<details>
<summary>Upgrade from the YAML/MQTT version</summary>

1. Export your map from the old card. Keep your custom card configuration and a Home Assistant backup.
2. Remove the old `packages/event2action.yaml` include and standalone card resource.
3. Restart Home Assistant to stop the old runtime, then install the integration.
4. Select **Import Map** and test representative buttons.

Old undo backups and blocking duration settings do not transfer.

Maps from **v0.1.3-beta** need conversion before import. [Migration guide](migration/README.md)

To roll back, remove the integration and restart, restore the previous package and card resource, restart again, and import the original export.

</details>

## Configure

**Card settings** in the sidebar header opens the Learning Card editor. Configure entity domains, automatic unblocking, logging, service data suggestions, and prefilled service data. Sidebar card settings are saved in Home Assistant. Dashboard cards have their own configuration through the dashboard editor.

**Integration settings → Configure** opens Event2Action's runtime options. The same screen is available under **Settings → Devices & services → Event2Action**.

| Setting | Purpose |
| --- | --- |
| ESPHome RF433 / ZHA adapters | Enable or disable each built-in adapter. Disable one before enabling a replacement for the same events. |
| Show in sidebar | Show or hide the entry. The page remains at `/event2action-learning`. |
| RF433 event name | Defaults to `esphome.rf433`. Change it for a sniffer using the same payload format under another event name. |
| Toggle repeat suppression | Ignore rapid repeats of the same toggle mapping. Default 500 ms; set to 0 to disable. |

The RF433 event name and toggle repeat suppression are under **Advanced settings**. Integration settings apply immediately. Select **Adapter examples** from the card or integration settings for source setup.

## Everyday use

Use **Block events** while learning if existing mappings could cause unwanted actions. Learning and blocking are independent controls. Save a mapping before switching views, as unsaved drafts belong to the open card.

Closing the last card ends learning after a three-second grace period and, with **Auto unblock** enabled, clears the event block. Switching between Event2Action views during that time preserves both. The blocking timer also expires normally.

The first enabled mapping for a protocol/code pair runs. Toggle repeat suppression prevents repeated radio messages from immediately toggling a device back. Other actions and learning continue to receive repeats.

Export maps as JSON for portable backups or bulk edits. To change several mappings at once, edit the exported file and reimport it; keep the original as a backup. The integration stores maps and undo snapshots in `/config/.storage/event2action.maps`; edit them through the UI.

For richer actions, map a button to a script. The RF433 sniffer project includes an optional dimmer-control script. [Dimmer script](https://github.com/Dschuli/rf433-esphome-sniffer/tree/main/dimmer_control)

## Troubleshooting

- **Card missing or outdated** — Remove old `/hacsfiles/` or `/local/` Event2Action resource entries and refresh the browser.
- **No incoming event** — Check your source integration, then listen for `event2action_bus` in Developer Tools → Events. Follow your source's adapter guide.
- **No action** — Check that the mapping is enabled, events are unblocked, and the target entity and action exist.
- **Import rejected** — Follow the reported entry/field error. Older v0.1.3-beta maps need conversion first.
- **Save failed** — Check HA storage permissions, free space, and logs, then retry. The previous map remains active.
- **Another session changed the map** — Reload and review the newer data before saving.

For a hardware-free test, fire `esphome.rf433` in Developer Tools → Events with `{"protocol":1,"code":"111111111","command":"test"}`. Use your configured RF433 event name if you changed it.

## Documentation

- [Quick start](QUICKSTART.md) — Installation and your first mapping.
- [Adapter examples](examples/adapters/EXAMPLES_README.md) — Supported sources, device setup, and custom adapters.
- [Mapping editor reference](e2a-mapping-editor-reference.md) — Find/edit, action testing, card settings, and import/export.

## Acknowledgments

- Home Assistant community for inspiration and support
- All contributors and users of this project
- AI-assisted tools were used to support the coding, documentation, and review process. All resulting changes were reviewed and tested by the project maintainer.

## License

This project is open source and available under the MIT License.
