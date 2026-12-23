# Native code and patches

Most of the app is JavaScript, but some parts use Android or iOS directly.

## Android and iOS from JavaScript

NativeScript lets JavaScript call the functions of the system, for example `android.webkit.WebSettings` or
`NSFileManager`. Use `isAndroid` and `isIOS` to keep the two apart:

```js
import { isAndroid } from '@nativescript/core';

if (isAndroid) {
  // android.*, androidx.*, java.*
} else {
  // NS*, UI*, WK*
}
```

Put such code in `app/utils/platform/` or `app/utils/webview/`, with one function that works on both systems. Components
then don't need to know which system they run on.

## Java and Swift files

There is one feature with its own native code: map tiles from OpenStreetMap. Their servers require a user agent that
names the app, which a web view can't send.

| File | Task |
|---|---|
| `app/utils/tile-proxy.js` | Changes tile addresses in the page to `iitc-tile://` |
| `app/utils/webview/tile-proxy.js` | Creates the native part |
| `App_Resources/Android/src/main/java/org/exarhteam/iitcprime/TileFetcher.java` | Loads and caches tiles on Android |
| `App_Resources/iOS/src/TileSchemeHandler.swift` | The same on iOS |

Both versions behave alike. If you change one, change the other.

To send tiles of another server through the app, add its host to `TILE_PROXY_HOSTS`.

## Settings of the native projects

| File in `App_Resources/` | Content |
|---|---|
| `Android/app.gradle` | Android versions, processor types, version number |
| `Android/src/main/AndroidManifest.xml` | Permissions and links that open the app |
| `Android/src/main/res/` | Icons, colors and styles |
| `Android/src/debug`, `src/beta`, `src/release` | Icons of each build type |
| `iOS/Info.plist` | iOS settings, links and version |
| `iOS/build.xcconfig`, `iOS/Podfile` | Build settings and native packages |

The app needs Android 7 (API level 24) or iOS 15.

`platforms/` is created by the build. **Changes there are lost.** The same is true for `strings.xml`, which is created
from `app/i18n/en.default.json`.

## Patches

The app corrects some npm packages with [patch-package](https://github.com/ds300/patch-package). `npm ci` applies the
files in `patches/`.

| Package | Why it is patched |
|---|---|
| `@nativescript/core` | Faster downloads on Android, layout corrections on iOS |
| `@modos189/nativescript-webview-x` | Own address types such as `iitc-tile://` on Android |
| `@nativescript-community/ui-webview` | Own address types, load errors, popups on iOS |
| `@nativescript-community/ui-collectionview` | Crashes in lists on Android |
| `@nativescript-community/ui-persistent-bottomsheet` | Dragging the bottom panel and scrolling its list |

### Change a patch

1. Edit the file in `node_modules/`.
2. Test the app.
3. Save the change:

   ```bash
   npx patch-package @nativescript-community/ui-webview
   ```

4. Commit the changed file in `patches/`.

A patch belongs to one version of a package. After an update, check whether it still applies and is still needed.
