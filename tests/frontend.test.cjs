// Exercise card behavior with browser/HA boundaries stubbed, without a browser.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function card(storage = { getItem: () => null, setItem() {} }) {
  const source = fs.readFileSync("src/e2a-learning-card.js", "utf8").replace(/^import .*;\r?\n/gm, "");
  const tags = new Map();
  const context = {
    LitElement: class { requestUpdate() {} disconnectedCallback() {} },
    BusyOverlayMixin: base => base,
    CONFIG: { DEFAULT_BLOCK_SECONDS: 60, AUTO_UNBLOCK: true },
    logger: { info() {}, debug() {}, warn() {}, error() {} },
    renderNavigationLinks: () => "Integration settings | Adapter examples",
    setLogLevel() {}, formatDateTime: (_, value) => String(value),
    confirm: async () => true,
    customElements: { get: name => tags.get(name), define: (name, value) => tags.set(name, value) },
    window: {}, localStorage: storage, structuredClone, Date, JSON, Set, Object, Number, performance, clearInterval,
    html: (parts, ...values) => parts.reduce((text, part, i) => text + part + (values[i] ?? ""), ""),
    css: () => "", e2aTheme: "", e2aLayout: "", e2aComponents: "", e2aStyles: "",
  };
  vm.runInNewContext(source, context);
  const result = new (tags.get("event2action-learning-card"))();
  result.hass = { connection: {}, callWS: async () => {} };
  result.renderBusyOverlay = () => "";
  result._applyBackend({ storage: { revision: 0, runtime: { map: [], settings: { block_seconds: 60 }, last_updated: new Date().toISOString() } }, last_event: null });
  return result;
}

const irEvent = {
  proto: "NEC", code: "0x00FF:0x16E9", command: "0x16E9", source: "ir",
  device_ieee: "abc", device_id: "ha-id", transceiver: "Hall",
  raw: "9000,-4500,560", carrier_hz: "38000",
};

function learnIR(instance, event = irEvent, ts = "2026-01-01T00:00:01Z") {
  instance._applyBackend({
    learning_mode: true, learning_started_at: "2026-01-01T00:00:00Z",
    last_event: { ...event, ts },
  });
}

test("IR save uses the locked capture even after another press", async () => {
  const instance = card();
  learnIR(instance);
  learnIR(instance, { ...irEvent, raw: "123,-456", transceiver: "Kitchen" }, "2026-01-01T00:00:02Z");
  instance._draft.active = false;
  let saved;
  instance.hass.callWS = async message => {
    saved = JSON.parse(JSON.stringify(message.map[0]));
    return { learning_mode: false, last_event: null };
  };
  await instance._saveMap();
  for (const [key, value] of Object.entries(irEvent)) assert.equal(saved[key], value);
  assert.equal(saved.ts, undefined);
});

test("learning fills missing metadata on an old mapping only in the draft", () => {
  const instance = card();
  const entry = { proto: irEvent.proto, code: irEvent.code, device_ieee: "abc", name: "TV" };
  instance._records.runtime.attributes.map.push(entry);
  learnIR(instance);
  assert.equal(instance._isDirty(), true);
  assert.equal(instance._draft.raw, irEvent.raw);
  assert.equal(instance._draft.name, "TV");
  assert.equal(entry.raw, undefined);
});

test("another receiver and search edits leave saved IR details intact", () => {
  const instance = card();
  instance._records.runtime.attributes.map.push({ ...irEvent });
  learnIR(instance, { ...irEvent, device_ieee: "def", transceiver: "Kitchen", raw: "123,-456" });
  assert.equal(instance._isDirty(), false);
  for (const [key, value] of Object.entries(irEvent)) assert.equal(instance._draft[key], value);
  const legacy = { proto: "1", code: "42", device_ieee: "rf" };
  instance._records.runtime.attributes.map.push(legacy);
  instance._start_EditMode("1", "42", undefined, true);
  assert.equal(instance._draft.raw, undefined);
  assert.equal(instance._draft.source, undefined);
});

test("last event renders optional fields and collapsed IR details", () => {
  const instance = card();
  instance._applyBackend({ last_event: { ...irEvent, ts: "2026-01-01T00:00:01Z" } });
  const view = instance.render();
  for (const value of ["IR", "Hall", "NEC", irEvent.code, irEvent.command, "ha-id", "abc", "38 kHz", "3 pulses"]) {
    assert.ok(view.includes(`<dd>${value}</dd>`), value);
  }
  assert.match(view, /<details class="capture-details" @toggle/);
  assert.match(view, /<textarea readonly[^>]*9000,-4500,560/);
  assert.match(view, /Copy timings/);
  const legacy = instance._renderCapture({ proto: "1", code: "42", device_ieee: "0" });
  assert.doesNotMatch(legacy, /Technical details|Source|Transceiver|Command|undefined/);
  assert.match(instance._renderCapture({ source: "rf433" }), /RF433/);
  assert.match(instance._renderCapture({ source: "zha" }), /ZHA/);
});

test("learning and search show locked receiver information", () => {
  const instance = card();
  learnIR(instance);
  learnIR(instance, { ...irEvent, transceiver: "Kitchen" }, "2026-01-01T00:00:02Z");
  assert.match(instance.render(), /<dd>Hall<\/dd>/);
  const saved = card();
  saved._records.runtime.attributes.map.push(irEvent);
  saved._lastEvent = { ...irEvent, transceiver: "Kitchen" };
  saved._openSearchResult(irEvent);
  assert.match(saved.render(), /<dd>Hall<\/dd>/);
  assert.doesNotMatch(saved.render(), /<dd>Kitchen<\/dd>/);
});

test("source and transceiver are searchable independently", () => {
  const instance = card();
  const entries = [irEvent, { source: "rf433", transceiver: "IR room" }];
  instance._searchQuery = "ir";
  assert.equal(instance._filterMappings(entries).length, 2);
  instance._searchFields = ["source"];
  assert.equal(instance._filterMappings(entries)[0], irEvent);
  instance._searchFields = ["transceiver"];
  assert.equal(instance._filterMappings(entries)[0], entries[1]);
});

test("timings remain selectable when clipboard access is unavailable", async () => {
  const instance = card();
  let selected = false;
  const field = { value: irEvent.raw, focus() {}, select() { selected = true; } };
  await instance._copyTimings({ currentTarget: { parentElement: { querySelector: () => field } } });
  assert.equal(selected, true);
  assert.match(instance._renderCapture(irEvent), /Copy manually/);
});

test("fresh install exposes import before receiving a hardware event", () => {
  const instance = card();
  assert.equal(instance._hasValidLastData, false);
  assert.match(instance.render(), /Import/);
});

test("save waits for backend acknowledgement and sends expected revision", async () => {
  const instance = card();
  let message;
  instance.hass.callWS = async value => {
    message = value;
    assert.equal(instance._revision, 0);
    return { storage: { revision: 1, runtime: { map: [], settings: { block_seconds: 90 }, last_updated: new Date().toISOString() } } };
  };
  await instance._save_map("runtime", [], { block_seconds: 90 });
  assert.equal(message.type, "event2action/save");
  assert.equal(message.revision, 0);
  assert.equal(instance._revision, 1);
  assert.equal(instance._blockSeconds, 90);
});

test("failed save retains edit lock and unsaved draft", async () => {
  const instance = card();
  instance._lockedPcc = { proto: "1", code: "42" };
  instance._draft = { proto: "1", code: "42", active: false };
  instance._original = {};
  instance._editorStartedAt = Date.now() + 100;
  instance.hass.callWS = async () => { throw new Error("disk full"); };
  await instance._saveMap();
  assert.ok(instance._lockedPcc);
  assert.equal(instance._draft.code, "42");
  assert.equal(instance._revision, 0);
});

test("block countdown ignores clock differences between HA and browser", () => {
  const instance = card();
  for (const skew of [-2, 2, 120]) {
    const serverTime = Date.now() / 1000 + skew;
    instance._applyBackend({ blocked_until: serverTime + 60, server_time: serverTime });
    assert.equal(instance._blockCounter, 60);
    const remaining = instance._blockedUntil - performance.now() / 1000;
    assert.ok(remaining > 59 && remaining <= 60);
  }
  instance._applyBackend({ blocked_until: 0, server_time: Date.now() / 1000 });
  assert.equal(instance._blockCounter, 0);
  assert.equal(instance._blockedUntil, 0);
});

test("card prefers first active match but keeps inactive mappings editable", () => {
  const instance = card();
  const inactive = { proto: "1", code: "42", active: false };
  const firstActive = { proto: "1", code: "42", active: true, entity: "light.first" };
  const secondActive = { proto: "1", code: "42", active: true, entity: "light.second" };
  assert.equal(instance.findMapping([inactive, firstActive, secondActive], "1", "42"), firstActive);
  assert.equal(instance.findMapping([inactive], "1", "42"), inactive);
  assert.equal(instance.findMapping([inactive], "1", "other"), null);
});

test("learning and block state are shared by existing and newly opened cards", () => {
  const sidebar = card();
  const dashboard = card();
  const serverTime = Date.now() / 1000;
  const status = {
    learning_mode: true, learning_started_at: new Date().toISOString(), learning_revision: 1,
    blocked_until: serverTime + 60, server_time: serverTime, last_event: null,
  };
  sidebar._applyBackend(status);
  dashboard._applyBackend(status);
  assert.equal(sidebar._learningMode, true);
  assert.equal(dashboard._learningMode, true);
  assert.equal(sidebar._blockCounter, 60);
  assert.equal(dashboard._blockCounter, 60);
  const newlyOpened = card();
  newlyOpened._applyBackend(status);
  assert.equal(newlyOpened._learningMode, true);
  assert.equal(newlyOpened._blockCounter, 60);
  for (const instance of [sidebar, dashboard, newlyOpened]) {
    instance._applyBackend({ ...status, learning_mode: false, blocked_until: 0 });
    assert.equal(instance._learningMode, false);
    assert.equal(instance._blockCounter, 0);
  }
});

test("leaving one card does not send a global unblock or learning-off command", () => {
  const instance = card();
  let commands = 0;
  let unsubscribed = false;
  instance.hass.callWS = async () => { commands++; };
  instance._blockedUntil = performance.now() / 1000 + 60;
  instance._learningMode = true;
  instance._unsubscribeBackend = () => { unsubscribed = true; };
  instance.disconnectedCallback();
  assert.equal(commands, 0);
  assert.equal(unsubscribed, true);
  assert.equal(instance._learningMode, true);
});

function editor(storage) {
  const source = fs.readFileSync("src/e2a-card-editor.js", "utf8").replace(/^import[\s\S]*?;\r?\n/gm, "");
  const tags = new Map();
  vm.runInNewContext(source, {
    LitElement: class {}, html: () => "", css: () => "", localStorage: storage,
    AUTO_UNBLOCK: true, CUSTOM_COMMON_SERVICE_DATA_KEYS: {}, ENTITY_DOMAIN_LIST: [],
    LOG_LEVEL: 2, PREFILL_SERVICE_DATA: {},
    customElements: { get: name => tags.get(name), define: (name, value) => tags.set(name, value) },
  });
  return new (tags.get("event2action-learning-card-editor"))();
}

test("advanced sections start collapsed and remember independent state when reopened", () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  const first = editor(storage);
  assert.equal(first._expandedSections.common, false);
  assert.equal(first._expandedSections.prefill, false);
  first._onSectionToggle("common", { currentTarget: { open: true } });
  const reopened = editor(storage);
  assert.equal(reopened._expandedSections.common, true);
  assert.equal(reopened._expandedSections.prefill, false);
  reopened._onSectionToggle("common", { currentTarget: { open: false } });
  assert.equal(editor(storage)._expandedSections.common, false);
});

test("advanced sections still toggle when browser storage is unavailable", () => {
  const instance = editor({ getItem() { throw new Error("denied"); }, setItem() { throw new Error("denied"); } });
  instance._onSectionToggle("prefill", { currentTarget: { open: true } });
  assert.equal(instance._expandedSections.prefill, true);
});

function mappingEditor(timers = { setTimeout: () => 0, clearTimeout() {} }) {
  const source = fs.readFileSync("src/e2a-editor.js", "utf8").replace("export class", "class").replace(/^import .*;\r?\n/gm, "");
  const tags = new Map();
  vm.runInNewContext(source, {
    LitElement: class { requestUpdate() {} },
    html: () => "", css: () => "", ENTITY_DOMAIN_LIST: [],
    CUSTOM_COMMON_SERVICE_DATA_KEYS: {}, PREFILL_SERVICE_DATA: {},
    e2aTheme: "", e2aComponents: "", e2aLayout: "", e2aStyles: "",
    ...timers, structuredClone, logger: { info() {}, debug() {}, error() {} },
    customElements: { get: name => tags.get(name), define: (name, value) => tags.set(name, value) },
  });
  const instance = new (tags.get("e2a-editor"))();
  instance._working = { entity: "light.test", service: "light.turn_on", active: false, service_data: { brightness: 10 } };
  return instance;
}

test("replay only saves an IR capture without an action and has its own search status", async () => {
  const instance = card();
  learnIR(instance);
  instance._setReplayOnly(true);
  assert.match(instance.render(), /Replay only/);
  assert.doesNotMatch(instance.render(), /<span>Enabled/);
  let saved;
  instance.hass.callWS = async message => {
    saved = message.map[0];
    return { learning_mode: false, last_event: null };
  };
  await instance._onEditorSave();
  assert.equal(saved.replay_only, true);
  assert.equal(saved.active, false);
  assert.equal(saved.raw, irEvent.raw);
  assert.ok(!saved.entity && !saved.service);
  const map = [saved, { active: false }, { active: true }];
  instance._searchStatus = "replay";
  assert.equal(instance._filterMappings(map).length, 1);
  assert.equal(instance._filterMappings(map)[0], saved);
  instance._searchStatus = "inactive";
  assert.equal(instance._filterMappings(map).length, 1);
  instance._openSearchResult(saved);
});

test("converting an IR action retains its settings and leaves it disabled on return", async () => {
  const instance = card();
  const entry = { ...irEvent, active: true, service: "light.toggle", entity: "light.tv" };
  instance._records.runtime.attributes.map.push(entry);
  instance._openSearchResult(entry);
  instance._setReplayOnly(true);
  instance._setReplayOnly(false);
  assert.equal(instance._isDirty(), false);
  instance._setReplayOnly(true);
  instance.hass.callWS = async message => ({ storage: {
    revision: 1, runtime: { map: message.map, settings: {}, last_updated: new Date().toISOString() },
  }, learning_mode: false, last_event: null });
  await instance._onEditorSave();
  instance._openSearchResult(instance._records.runtime.attributes.map[0]);
  assert.equal(instance._draft.replay_only, true);
  instance._setReplayOnly(false);
  assert.equal(instance._draft.active, false);
  assert.equal(instance._draft.service, entry.service);
  assert.equal(instance._draft.entity, entry.entity);
});

test("replay editor hides action controls and cannot test a retained action", async () => {
  const instance = mappingEditor({
    html: (parts, ...values) => parts.reduce((s, part, i) => s + part + (values[i] ?? ""), ""),
  });
  let calls = 0;
  instance.hass = { callWS: () => { calls++; } };
  instance.draft = { ...irEvent, replay_only: true };
  const view = instance.render();
  assert.doesNotMatch(view, /Test action|service-data-input|\.label=Entity/);
  assert.match(view, /\.label=Remote/);
  assert.match(view, />Save</);
  await instance._onTestAction();
  assert.equal(calls, 0);
});

test("test action sends unsaved field values once and preserves the draft", async () => {
  const instance = mappingEditor();
  instance.shadowRoot = { querySelector: () => ({ value: '{"brightness":42}' }) };
  const before = JSON.stringify(instance._working);
  let calls = 0;
  let finish;
  instance.hass = { callWS: message => {
    calls++;
    assert.equal(message.type, "event2action/test_action");
    assert.equal(message.service_data.brightness, 42);
    return new Promise(resolve => { finish = resolve; });
  } };
  const pending = instance._onTestAction();
  await instance._onTestAction();
  assert.equal(calls, 1);
  assert.equal(instance._testing, true);
  finish();
  await pending;
  assert.equal(instance._testing, false);
  assert.equal(instance._testMessage, "Action call completed.");
  assert.equal(JSON.stringify(instance._working), before);
});

test("test action rejects invalid JSON and non-object data without running an old value", async () => {
  for (const value of ['{broken', '[]', 'null', '42']) {
    const instance = mappingEditor();
    instance.shadowRoot = { querySelector: () => ({ value }) };
    instance.hass = { callWS: async () => assert.fail("Invalid data must not execute") };
    await instance._onTestAction();
    assert.match(instance._testMessage, /Test failed:/);
  }
});

test("test action reports backend errors and can be retried", async () => {
  const instance = mappingEditor();
  instance.hass = { callWS: async () => { throw new Error("Device unavailable"); } };
  await instance._onTestAction();
  assert.match(instance._testMessage, /Device unavailable/);
  assert.equal(instance._testing, false);
  instance.hass.callWS = async () => {};
  await instance._onTestAction();
  assert.equal(instance._testMessage, "Action call completed.");
});


test("test feedback expires after five seconds and clicking pins then dismisses it", async () => {
  const pending = new Map();
  let id = 0;
  const instance = mappingEditor({
    setTimeout(callback, delay) { assert.equal(delay, 5000); pending.set(++id, callback); return id; },
    clearTimeout(key) { pending.delete(key); },
  });
  instance.hass = { callWS: async () => ({}) };
  await instance._onTestAction();
  [...pending.values()][0]();
  assert.equal(instance._testMessage, "");
  await instance._onTestAction();
  instance._toggleTestMessage();
  assert.equal(instance._testMessagePinned, true);
  assert.equal(pending.size, 0);
  assert.equal(instance._testMessage, "Action call completed.");
  instance._toggleTestMessage();
  assert.equal(instance._testMessage, "");
  assert.equal(instance._testMessagePinned, false);
});


test("reconnecting card skips the stored event and edits only a new event", () => {
  const instance = card();
  let edits = 0;
  instance._start_EditMode = () => { edits++; instance._lockedPcc = { proto: "1", code: "42" }; };
  const status = {
    learning_mode: true, learning_started_at: "2026-01-01T00:00:00Z",
    last_event: { proto: "1", code: "42", ts: "2026-01-01T00:00:01Z" },
    subscription_snapshot: true,
  };
  instance._applyBackend(status);
  assert.equal(edits, 0);
  instance._applyBackend({ ...status, subscription_snapshot: false,
    last_event: { ...status.last_event, ts: "2026-01-01T00:00:02Z" } });
  assert.equal(edits, 1);
  instance._releaseBackend();
  assert.equal(instance._lockedPcc, null);
  instance._applyBackend({ ...status, last_event: { ...status.last_event, ts: "2026-01-01T00:00:02Z" } });
  assert.equal(edits, 1);
});


test("a rejected card heartbeat clears the edit and reconnects", async () => {
  const instance = card();
  instance._lockedPcc = { proto: "1", code: "42" };
  instance._draft = { name: "unsaved" };
  instance._unsubscribeBackend = () => {};
  let reconnects = 0;
  instance._connectBackend = () => { reconnects++; };
  instance.hass.callWS = async message => {
    assert.equal(message.type, "event2action/heartbeat");
    assert.equal(message.client_id, instance._clientId);
    return { active: false };
  };
  await instance._heartbeatBackend();
  assert.equal(instance._lockedPcc, null);
  assert.equal(instance._draft, null);
  assert.equal(reconnects, 1);
});


test("layout visibility cannot disconnect a card on its active route", () => {
  const instance = card();
  instance.checkVisibility = () => false;
  instance.getClientRects = () => [];
  instance._viewPath = "/event2action";
  let connections = 0;
  let releases = 0;
  instance._connectBackend = () => { connections++; };
  instance._heartbeatBackend = () => {};
  instance._releaseBackend = () => { releases++; };
  instance._backendConnection = {};
  // The test's window has no location; layout alone must never stop delivery.
  instance._syncCardPresence();
  assert.equal(connections, 1);
  assert.equal(releases, 0);
});

test("failed subscription clears connection state so it can be retried", async () => {
  const instance = card();
  instance.isConnected = true;
  let attempts = 0;
  instance.hass.connection.subscribeMessage = async () => {
    attempts++;
    throw new Error("temporary subscription failure");
  };
  await instance._connectBackend();
  assert.equal(instance._backendConnection, null);
  instance._nextBackendAttempt = 0;
  await instance._connectBackend();
  assert.equal(attempts, 2);
});


function searchableCard() {
  const instance = card();
  instance._records.runtime.attributes.map = [
    { proto: "rf", code: "123", name: "Living Room", remote: "Sofa", command: "Power", entity: "light.living", service: "light.toggle", device_ieee: "saved-device", active: true, service_data: { brightness: 42 } },
    { proto: "zha", code: "456", name: "Bedroom", remote: "Bedside", button: "Dim", entity: "light.bedroom", service: "light.turn_on", active: false },
  ];
  return instance;
}

test("mapping search matches partial text across fields, JSON and legacy commands", () => {
  const instance = searchableCard();
  const map = instance._records.runtime.attributes.map;
  for (const query of ["  LIVING  ", "sOf", "123", "saved-dev", "brightness"]) {
    instance._searchQuery = query;
    assert.equal(instance._filterMappings(map)[0], map[0]);
    assert.equal(instance._filterMappings(map).length, 1);
  }
  instance._searchQuery = "dim";
  assert.equal(instance._filterMappings(map)[0], map[1]);
  instance._searchQuery = "";
  assert.equal(instance._filterMappings(map).length, 2);
});

test("selected search fields match any chosen field and exclude other fields", () => {
  const instance = searchableCard();
  const map = instance._records.runtime.attributes.map;
  instance._searchFields = ["name", "remote"];
  instance._searchQuery = "toggle";
  assert.equal(instance._filterMappings(map).length, 0);
  instance._searchQuery = "bedside";
  assert.equal(instance._filterMappings(map)[0], map[1]);
  instance._searchQuery = "living";
  assert.equal(instance._filterMappings(map)[0], map[0]);
  instance._searchFields = [];
  instance._searchQuery = "toggle";
  assert.equal(instance._filterMappings(map)[0], map[0]);
});

test("search editing preserves saved metadata and cancel restores filtered results", async () => {
  const instance = searchableCard();
  const entry = instance._records.runtime.attributes.map[0];
  instance._lastDeviceIeee = "unrelated-last-event";
  instance._searchOpen = true;
  instance._searchQuery = "living";
  instance._searchFields = ["name"];
  instance._openSearchResult(entry);
  assert.equal(instance._learningMode, false);
  assert.equal(instance._draft.device_ieee, "saved-device");
  assert.equal(instance._draft.command, "Power");
  instance._draft.name = "Changed";
  assert.equal(entry.name, "Living Room");
  await instance._onEditorCancel();
  assert.equal(instance._lockedPcc, null);
  assert.equal(instance._searchOpen, true);
  assert.equal(instance._searchQuery, "living");
  assert.equal(instance._searchFields[0], "name");
  assert.match(instance.render(), /Find &amp; edit mappings/);
  assert.match(instance.render(), /Living Room/);
});

test("saving a search result updates the mapping and retains the search", async () => {
  const instance = searchableCard();
  instance._searchOpen = true;
  instance._searchQuery = "living";
  instance._openSearchResult(instance._records.runtime.attributes.map[0]);
  instance._draft.remote = "New remote";
  instance.hass.callWS = async message => ({ storage: {
    revision: 1, runtime: { map: message.map, settings: {}, last_updated: new Date().toISOString() },
  }, learning_mode: false, last_event: null });
  await instance._saveMap();
  assert.equal(instance._lockedPcc, null);
  assert.equal(instance._searchOpen, true);
  assert.equal(instance._searchQuery, "living");
  assert.equal(instance._filterMappings(instance._records.runtime.attributes.map)[0].remote, "New remote");
});

test("search displays empty and no-match feedback", () => {
  const instance = searchableCard();
  assert.match(instance._renderMappingSearch([]), /No saved mappings yet/);
  instance._searchQuery = "nonexistent";
  assert.match(instance.render(), /No matching mappings/);
});


test("card width defaults to compact and remembers expansion in this browser", () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  const instance = card(storage);
  assert.equal(instance._wideLayout, false);
  assert.match(instance.render(), /Expand width/);
  instance._toggleCardWidth();
  assert.equal(instance._wideLayout, true);
  assert.match(instance.render(), /wide-layout/);
  assert.match(instance.render(), /Collapse width/);
  const reopened = card(storage);
  assert.equal(reopened._wideLayout, true);
  reopened._toggleCardWidth();
  assert.equal(card(storage)._wideLayout, false);
});

test("width control remains usable when browser storage is blocked", () => {
  const instance = card({ getItem() { throw new Error("denied"); }, setItem() { throw new Error("denied"); } });
  assert.equal(instance._wideLayout, false);
  instance._toggleCardWidth();
  assert.equal(instance._wideLayout, true);
});


test("status filter combines with text search and treats missing active as inactive", () => {
  const instance = searchableCard();
  const map = instance._records.runtime.attributes.map;
  map.push({ proto: "rf", code: "789", name: "Unconfigured" });
  assert.equal(instance._searchStatus, "all");
  assert.equal(instance._filterMappings(map).length, 3);
  assert.equal(instance._searchFieldOptions().some(option => option.value === "active"), false);
  instance._searchStatus = "active";
  assert.equal(instance._filterMappings(map).length, 1);
  assert.equal(instance._filterMappings(map)[0], map[0]);
  instance._searchStatus = "inactive";
  assert.equal(instance._filterMappings(map).length, 2);
  instance._searchQuery = "BED";
  instance._searchFields = ["name"];
  assert.equal(instance._filterMappings(map)[0], map[1]);
  assert.equal(instance._filterMappings(map).length, 1);
  instance._searchStatus = "active";
  assert.equal(instance._filterMappings(map).length, 0);
  instance._searchStatus = "all";
  assert.equal(instance._filterMappings(map).length, 1);
});


test("search field checklist supports several selections and individual removal", () => {
  const instance = searchableCard();
  const map = instance._records.runtime.attributes.map;
  instance._toggleSearchField("remote", true);
  instance._toggleSearchField("name", true);
  instance._toggleSearchField("name", true);
  assert.equal(instance._searchFields.length, 2);
  instance._searchQuery = "bedside";
  assert.equal(instance._filterMappings(map)[0], map[1]);
  instance._toggleSearchField("remote", false);
  assert.equal(instance._searchFields.length, 1);
  assert.equal(instance._filterMappings(map).length, 0);
  instance._toggleSearchField("name", false);
  assert.equal(instance._filterMappings(map)[0], map[1]);
  assert.match(instance._renderMappingSearch(map), /type="checkbox"/);
  assert.match(instance._renderMappingSearch(map), /Done/);
});
