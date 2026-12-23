# How plugins run in Prime

IITC Prime opens the Intel map in a WebView, a browser window inside the app. It then runs IITC and the plugins in that
page. Most plugins written for the browser work without changes.

## What happens when the page loads

1. The app adds its own functions to the page as [`window.app`](./window-app).
2. It runs IITC and all plugins that are turned on. The order of the plugins is not fixed.
3. Each plugin adds its `setup` function to `window.bootPlugins`.
4. IITC starts and calls every `setup` function.

Two rules follow from this:

- **Do your work in `setup`.** Before that, IITC and other plugins may not be ready.
- **Handle a late start.** If a plugin is turned on while the map is open, IITC has already started. The standard wrapper
  covers this: it calls `setup` itself when `window.iitcLoaded` is set.

If your plugin needs to start before or after others, set `setup.priority` to `'high'` or `'low'`.

## Differences from a browser

| Topic | In IITC Prime |
|---|---|
| Page context | Plugins run directly in the page. `unsafeWindow` is the same object as `window`. |
| `@match` | Not checked. Every plugin that is on runs on the Intel map and in demo mode. |
| `@require`, `@resource` | Not supported. Put everything into one file. |
| GM functions | Only a few exist. See [Storage and GM functions](./storage-gm). |
| Links to other websites | Open in the system browser, except [domains you allow](./files-sharing-logins#let-a-login-page-open-in-the-app) |
| Menus and layer list | Native. IITC's own layer list and chat tabs are hidden. |

Keep the correct `@match` lines anyway, because browsers need them:

```js
// @match https://intel.ingress.com/*
// @match https://intel-x.ingress.com/*
```

## Detect the app

| Check | True when |
|---|---|
| `window.isApp` | The plugin runs in IITC Prime or IITC Mobile |
| `window.useAppPanes()` | Your plugin can add its own screen. False in a browser and in desktop mode. |
| `window.app?.shareString` | This one function is available |

Prefer the last form. It keeps working if an app lacks the function.

Do not test the user agent. Users can change it in the settings.

## Release and beta

The beta version of IITC has functions that the release does not have. The online API reference describes the
development version, so it lists both.

On 23 December 2026, these were missing in release 0.43.3:

| Beta only | Works in both |
|---|---|
| `IITC.hooks.on(name, callback)` | `window.addHook(name, callback)` |
| `IITC.utils.exportFile(data, name, type)` | `window.saveFile(data, name, type)` |
| `IITC.utils.exportText(text)` | `window.app.shareString(text)`, in the app only |
| `IITC.utils.importFile(options)` | `L.FileListLoader.loadFiles(options)` |
| `IITC.options` (settings pages) | Your own dialog |

The examples in this guide use the names that work in both.

::: tip
Test your plugin with the release channel, even if you develop with beta. One missing function in `setup` stops the
whole plugin.
:::
