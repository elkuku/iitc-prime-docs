# Plugins and updates inside the app

This page follows a plugin from its download to the map. For the view of a plugin author, see
[How plugins run in Prime](../how-plugins-run).

## The parts

| File in `app/utils/` | Task |
|---|---|
| `manager/manager-service.js` | Used by the app. Sends each call to the worker and returns the answer. |
| `manager/manager-worker.js` | Runs in the background. Owns the `Manager` object of lib-iitc-manager. |
| `manager/plugin-scripts.js` | Writes and reads the plugin files for the web view |
| `manager/plugin-injection.js` | Decides about order, and prevents a plugin from running twice |
| `manager/plugin-installer.js` | Adds plugins that the user chose |
| `storage.js` | Stores plugins, IITC and settings |
| `backup.js` | Packs and unpacks backup files |

Channels, update checks and the reading of plugin headers are part of
[lib-iitc-manager](https://iitc-ce.github.io/lib-iitc-manager/), not of the app.

## From download to map

1. The worker asks lib-iitc-manager to check for updates and to store new code.
2. The code of each enabled plugin is written to a file. Only the file path goes to the app, because sending several
   megabytes between threads would slow it down.
3. `AppWebView.vue` registers the files with the web view. They run on every page load, in the order they were
   registered.
4. After the page has loaded, the app runs every enabled plugin that is still missing.

### Order

The GM functions come first, because plugins with GM functions need them. If one script changes,
`planPluginRegistration` removes it and everything after it, then adds them again. This keeps the order.

### No plugin runs twice

There are two ways for a plugin to reach the page, steps 3 and 4. Each file therefore starts with a check: the first
copy
that runs notes its ID in `window.__iitcInjected`, and a second copy does nothing.

## Storage

| Data | Place |
|---|---|
| Code of plugins and IITC | One file for each key, in a `storage` folder of the app |
| Settings and small values | `ApplicationSettings` of NativeScript |

`isFileKey` in `storage.js` decides which keys go to files. Older versions kept everything in the settings;
`storage-migration.js` moves that data once.

## IITC without internet

The build packs the current IITC release into the app. It is used when the app starts for the first time and can't
download IITC.

## When you change this part

- **Never send plugin code between worker and app.** Send the file path.
- `worker-polyfills.js` must stay the first import in the worker. Without it, the worker stops while it starts.
- `new Worker('./manager-worker.js')` needs the path as plain text. The build tool looks for exactly this form.
- To add a function: write a handler in `manager-worker.js`, a method in `manager-service.js`, and an action in the
  `manager` store module.
- The rules for order and double runs have unit tests in `tests/unit/plugin-injection.test.js`.
