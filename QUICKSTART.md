# Event2Action quick start

Requires Home Assistant 2026.11 or newer and an administrator account. MQTT is not required.

<a id="upgrade-an-existing-installation"></a>

## Upgrade from the YAML/MQTT version

1. Export your map to JSON in the old card and take a Home Assistant backup. For v0.1.3-beta maps, [convert the export first](migration/README.md).
2. Remove the old `packages/event2action.yaml` from Home Assistant's included packages and remove the standalone card/resource.
3. Restart Home Assistant to stop the old runtime.
4. Follow the installation steps below, then select **Import Map** in the card.

Old session and step backups do not transfer. Blocking duration resets to 60 seconds. Keep custom dashboard configuration separately. Do not remove MQTT or package includes used by other integrations. Update automations that reference old helpers or `script.temporary_toggle`.

## Install the integration

1. Open **Settings → Marketplace → Add from link** and enter `https://github.com/Dschuli/ha-event2action`.
2. Connect GitHub if prompted; choose **Integration** if asked for the type.
3. Open Event2Action's Marketplace page and select **Install**. Restart Home Assistant if prompted.
4. For a new setup, select **Settings → Devices & services → Add integration → Event2Action**.
5. Reload the browser and open **Event2Action** in the sidebar.

Already configured from a manual installation? Keep the existing setup, install through Marketplace, and restart HA. Do not add the integration or import mappings again.

Catalog admission is pending. The custom-repository method works now; [manual installation](README.md#install) is also available.

You can configure the sidebar card through **Card settings** in its header. The integration loads its card automatically; do not add a separate resource.

## Optional: add a dashboard panel view

The sidebar page is ready to use. If you prefer Event2Action inside a dashboard, give it a dedicated **Panel (single card)** view so the mapping editor has enough space.

1. Open your dashboard and enter **Edit dashboard**.
2. Add a new view. Set its title to **Event2Action** and its layout to **Panel (single card)**. Suggested settings: **Icon** `mdi:remote` and **URL** `event2action` (the view's URL path). Save the view settings.
3. In the new view, select **Add card → Manual** and enter:

   ```yaml
   type: custom:event2action-learning-card
   ```

4. Save the card and finish editing the dashboard.

The YAML above configures the card, not the view settings. Keep this as the view's only card. Configure it through the card editor; dashboard card settings are separate from the sidebar's **Card settings**.

## Settings

Open **Card settings** in the sidebar header for editor options. Use **Integration settings → Configure** for built-in adapters and sidebar visibility. Under **Advanced settings**, change the RF433 event name or toggle repeat suppression (default 500 ms; 0 disables it). Changes apply immediately. [Settings reference](README.md#configure)

## Map and test a button

1. If upgrading, import your saved JSON. Enable learning to create or edit mappings from button presses.
2. Block action execution while learning if needed. Learning and blocking are separate controls.
3. Press a button and choose its target and action. Select **Test action** to try it before saving, then **Save**.
   **Test action** runs even while events are blocked or the mapping is disabled.
4. Turn learning off, unblock events, and test the button.

To edit a saved mapping without its remote, expand **Find & edit mappings**, search, and select a result. Learning can stay off.

Without hardware, fire `esphome.rf433` in Developer Tools → Events:

```json
{"protocol": 1, "code": "111111111", "command": "test"}
```

RF433 and ZHA adapters are built in. Custom UI/YAML automations can fire `event2action_bus` with string `proto` and `code` values; no Python adapter code is required.

For another event source, choose an adapter from the [examples guide](examples/adapters/EXAMPLES_README.md). It covers Zigbee2MQTT, Matter, RF bridges, Wi-Fi and Bluetooth buttons, and custom events. Copy-and-edit examples need hardware testing.

The guide is also available through **Adapter examples** in the card header and integration settings.

Maps and undo backups are stored locally in Home Assistant. Use **Export Map** for a portable backup; edit maps through the UI rather than the storage file.

See [README.md](README.md) for storage behavior, troubleshooting, and rollback, and [the editor reference](e2a-mapping-editor-reference.md) for card options.
