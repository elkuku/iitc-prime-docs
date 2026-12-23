# `window.app` reference

IITC runs inside a WebView. To let the page use native features, IITC Prime adds an object called `window.app`
before IITC starts. IITC itself uses most of its functions. A plugin usually needs only a few.

| You want to | Use |
|---|---|
| Add a full-screen view to the app menu | [`addPane`](#addpane) |
| Save a file | `window.saveFile`, which calls [`saveFile`](#savefile) |
| Hand text to another app | [`shareString`](#sharestring) |
| Copy text | [`copy`](#copy) |
| Let a login page open inside the app | [`addInternalHostname`](#addinternalhostname) |

Prefer the function of IITC where one exists: it also works in a desktop browser. For examples, see
[Mobile interface](./mobile-interface) and [Files, sharing and logins](./files-sharing-logins).

## Before you call

**Check that the function exists.** `window.app` is missing in a browser, and other apps offer a different set.

```js
if (window.app?.addInternalHostname) {
  window.app.addInternalHostname('example.com');
}
```

**Do not expect a result.** Calls are sent to the app as messages and return `undefined` at once. You cannot tell
from the return value whether the action worked. The exceptions are [`getVersionName`](#getversionname) and
[`showZoom`](#interface).

**Pass simple values.** Arguments are converted to JSON, so functions, DOM elements and `Blob` objects do not
arrive.

`window.android` is an older name for the same object. Use `window.app` in new code.

## For plugins

### `addPane`

`addPane(name, label, icon)`

Adds an entry to the app menu that opens a full-screen view.

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Unique ID, for example `plugin-example`. A second pane with the same ID is ignored. |
| `label` | string | Text in the menu |
| `icon` | string | Name of a [Material Symbols](https://fonts.google.com/icons) icon, such as `bookmark`. Old `ic_action_*` names from IITC Mobile are translated where possible. Unknown names show a question mark. |

The app only shows the menu entry. Your plugin shows and hides its own content when the `paneChanged` hook runs:

```js
const PANE = 'plugin-example';

function setup() {
  // false in a browser and in desktop mode
  if (!window.useAppPanes()) return;

  const view = document.createElement('div');
  view.textContent = 'Hello from my pane';
  view.hidden = true;
  document.body.append(view);

  window.app.addPane(PANE, 'Example', 'star');
  window.addHook('paneChanged', pane => {
    view.hidden = pane !== PANE;
  });
}
```

To open a pane from code, call `window.show('plugin-example')`. To return to the map, call `window.show('map')`.

### `saveFile`

`saveFile(filename, dataType, content)`

Opens the system share sheet with a file, so the user can save it or send it on.

In a plugin, call `window.saveFile(content, filename, dataType)`. Note the different order. It also works in a browser.

| Parameter | Type | Description |
|---|---|---|
| `filename` | string | Suggested name. The characters `< > : " / \ \| ? *` are replaced by `_`. |
| `dataType` | string | MIME type. Prime does not use it at present. |
| `content` | string | The file content. Only text is supported. |

### `shareString`

`shareString(str)`

Opens the share dialog with a text. If sharing is not available, the text is copied to the clipboard.

### `copy`

`copy(s)`

Copies text to the clipboard and shows a short confirmation.

### `addInternalHostname`

`addInternalHostname(domain)`

Lets pages of a domain open inside the app. Other links open in the system browser. Plugins need this when their
service has its own login page.

Subdomains are included, so `example.com` also covers `login.example.com`. The Intel, Google and Apple sign-in pages
are already allowed.

The list is cleared each time the page loads, so call this function in `setup`.

### `intentPosLink`

`intentPosLink(lat, lng, zoom, title, isPortal, guid)`

Opens the menu for sharing a location: as text, as an Intel link, as coordinates or in a map app.

| Parameter | Type | Description |
|---|---|---|
| `lat`, `lng` | number | Position |
| `zoom` | number | Not used at present. Shared Intel links always use zoom level 17. |
| `title` | string | Name of the place |
| `isPortal` | boolean | `true` adds the portal to the Intel link and offers **Open in Ingress** |
| `guid` | string | Portal ID, optional |

### `getVersionName`

`getVersionName()`

Returns the version of the app as a string, for example `1.4.0`.

### `reloadIITC`

`reloadIITC(clearCache)`

Reloads the page. With `true`, the WebView cache and the map tile cache are cleared first.

## Used by IITC

IITC calls these functions to keep the native interface up to date. Plugins should use the IITC function in the last
column, if there is one.

### Interface

| Function | Purpose | In a plugin, use |
|---|---|---|
| `bootFinished()` | IITC has started | The `iitcLoaded` hook |
| `switchToPane(id)` | Another pane is open | `window.show(id)` |
| `setLayers(base_layer, overlay_layer)` | Sends the layer list, as two JSON strings | `window.layerChooser` |
| `addPortalHighlighter(name)` | Adds a highlighter to the menu | `IITC.portal.highlighter` |
| `setActiveHighlighter(name)` | Another highlighter is active | `IITC.portal.highlighter` |
| `setMapDarkMode(isDark)` | The base map is dark or light | |
| `showZoom()` | Returns whether the user wants zoom buttons on the map | |
| `dialogOpened(id, open)` | A dialog was opened or closed. Android only, for the back button | `window.dialog` |
| `dialogFocused(id)` | A dialog moved to the front. Android only | `window.dialog` |

### Status

| Function | Purpose |
|---|---|
| `setPortalStatus(guid, team, level, title, health, resonators, levelColor, isLoading)` | Selected portal in the bottom bar |
| `setMapStatus(portalLevels, mapStatus, requests)` | Loading state of the map in the bottom bar |
| `setProgress(progress)` | Progress bar, from 0 to 1. The value -1 means unknown and resets the bar. |
| `setFollowMode(follow)` | The map follows the user's position. Called by the User Location plugin. |

### Other

| Function | Purpose |
|---|---|
| `openDemo()` | Opens the demo server. Called by the button on the sign-in page. |
| `setPermalink(href)` | Accepted for compatibility. Prime ignores it. |

<small>Checked against the code of IITC Prime 1.4.0 (`1aa7375`). Examples tested with
1.4.1 on Android. Source:
[`bridge/index.js`](https://github.com/IITC-CE/IITC-Prime/blob/master/app/utils/bridge/index.js),
[`bridge/events-from-iitc.js`](https://github.com/IITC-CE/IITC-Prime/blob/master/app/utils/bridge/events-from-iitc.js).</small>
