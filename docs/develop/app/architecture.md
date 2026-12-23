# How the app works

The app consists of three parts that run separately and talk to each other.

```text
+-----------------------------+       +------------------+
| App (NativeScript, Vue)     | <---> | Worker           |
| screens, panel, store       |       | plugins, updates |
+-----------------------------+       +------------------+
      |                ^
      | runs           | calls
      | JavaScript     | window.app
      v                |
+-----------------------------+
| Web view                    |
| Intel page, IITC, plugins   |
+-----------------------------+
```

- **App:** draws everything except the map page. It runs on the main thread, so slow work here makes the app stutter.
- **Web view:** shows the Intel page with IITC and the plugins.
- **Worker:** a background thread that downloads, reads and updates plugins. See
  [Plugins and updates inside the app](./plugin-loading).

## Main files

| File | Task |
|---|---|
| `app/app.js` | Entry point: registers plugins and native elements, starts Vue |
| `app/components/Main.vue` | Main screen: map, bottom panel, back button, keyboard, screen edges |
| `app/components/AppWebView.vue` | Connects the map page to the app: loads scripts, passes messages in both directions |
| `app/components/BaseWebView.vue` | The web view itself: dialogs, console, popups, which links may open |
| `app/components/BottomPanel/` | The bottom panel and the status bar above it |
| `app/components/Settings/` | Settings, plugins, channels, backup, licenses |
| `app/utils/url-config.js` | Rules for addresses: map, popup or system browser |

## The store

The state of the app is in a [Vuex](https://vuex.vuejs.org/) store with six modules.

| Module | Holds |
|---|---|
| `ui` | Panel, screen edges, loading progress, current address |
| `navigation` | Screens added by plugins, open IITC dialogs |
| `map` | Layers, highlighters, portal and map status, location |
| `manager` | Plugins, channel, update status |
| `settings` | Switches in the settings |
| `debug` | Debug console |

**Some actions are empty on purpose**, for example `map/userLocationLocate` or
`ui/reloadWebView`. They only announce that something should happen. `AppWebView.vue` and `Main.vue` listen with
`subscribeAction` and do the work. When you look for the code behind an action, search for its name in these two files.

## Messages between app and map

**From the map to the app:** IITC and plugins call a function of `window.app`.

1. `buildBridgeScript` in `app/utils/bridge/index.js` creates these functions in the page. Each one sends a `JSBridge`
   event.
2. `router` in the same file receives the event and picks the handler.
3. The handler in `events-from-iitc.js` changes the store or opens a native dialog.

The page doesn't wait for an answer. Values that the page must read at once, such as the app version, are written into
the
page beforehand by `buildPrimeParamsScript`.

**From the app to the map:** the app runs a piece of JavaScript in the page. `events-to-iitc.js` contains one function
for
each command, which returns the code as text.

All functions are listed in the [`window.app` reference](../window-app).

## What happens at start

1. `app.js` starts Vue and shows `Main.vue`.
2. `Main.vue` loads the settings and starts the worker.
3. `AppWebView.vue` registers scripts that the web view runs on every page: styles, map tile proxy, `window.app`, demo
   mode, console and app values. Installed plugins and IITC follow.
4. The Intel page is opened once the scripts are registered, or after 3 seconds at the latest.
5. When the page has loaded, the app checks which scripts did not run and runs them now.
6. IITC reports `bootFinished`. The app then shows layers and status, and tells the page how much space the panel
   covers.

**The order matters.** `window.app` must exist before IITC starts, because IITC checks for it while loading.

On a reload, the registered scripts run again and steps 5 and 6 are repeated. A full reload also clears the cache of the
web view and the map tiles.

## Links

`url-config.js` decides where an address opens:

| Address | Opens in |
|---|---|
| Intel map or demo server | Main web view |
| Google and Apple sign-in, hosts added with `addInternalHostname` | Popup, or main web view if the page itself goes there |
| Everything else, and links such as `tg:` or `geo:` | System browser or the matching app |

`deep-links.js` handles links that open the app from outside: `iitc://`, Intel links and `.user.js` files.

## Crash reports

The project's beta and release builds send errors to Sentry. Builds from the official F-Droid repository don't. The code
is in `app/sentry.ts` and is only active in builds with
`--env.sentry`, so your debug build sends nothing.
