# Common changes

These instructions are based on the code of 23 December 2026, shortly after version 1.4.0. They list every file that has
to change.

## Add or change a text

1. Edit `app/i18n/en.default.json`.
2. Use the text in a component:

   ```vue
   <Label :text="$L('settings.zoom_controls.title')" />
   ```

   In a JavaScript file, use `l` instead:

   ```js
   import { l } from '@nativescript-community/l';

   l('dialog.ok');
   ```

The app is only available in English so far.

## Add a setting

The example adds a switch called `keepAwake`.

1. In `app/store/modules/settings.js`, add `keepAwake: false` to `state`.
2. In the same file, add it to `defaultSettings` in `resetSettings`, and add a getter:

   ```js
   isKeepAwake: state => state.keepAwake,
   ```

3. If the switch must do something at once, add that to `applySettings`. This action also runs at start, with an empty
   list of changed keys.
4. Add a title and a description to `app/i18n/en.default.json`.
5. In `app/components/Settings/SettingsView.vue`, add the switch, a computed value and a method, like the ones for
   `zoomControl`:

   ```vue
   <SettingsItem
     type="switch"
     :title="$L('settings.keep_awake.title')"
     :description="$L('settings.keep_awake.description')"
     :value="keepAwake"
     @change="updateKeepAwake"
   />
   ```

   ```js
   async updateKeepAwake(value) {
     await this.setSetting({ key: 'keepAwake', value });
   },
   ```

`setSetting` also saves the value.

## Add a function to `window.app`

Plugins on older app versions won't have your function, so they must check for it first. Before you start, ask whether
IITC
itself should offer the function to plugins.

The example adds `window.app.vibrate(duration)`.

1. In `app/utils/bridge/index.js`, add the name and its parameters to `events` in `buildBridgeScript`:

   ```js
   vibrate: ['duration'],
   ```

2. In the same file, add a case to `router`:

   ```js
   case 'vibrate':
     await vibrate(eventData.duration);
     break;
   ```

3. Write the `vibrate` function in `app/utils/bridge/events-from-iitc.js`, and import it in `index.js`.
4. Add it to the [`window.app` reference](../window-app).

**Check what you receive.** Every plugin can call the function, with any value.

**The function can't return a result.** If the page needs a value from the app, add it to `buildPrimeParamsScript`. The
value is then fixed until the map is reloaded.

## Send something to the map

1. Add a function to `app/utils/bridge/events-to-iitc.js` that returns JavaScript as text. End the text with `; true`,
   because not every result can be sent back to the app.
2. Put values into the text with `JSON.stringify`. Otherwise a quotation mark in a name breaks the code.
3. Add an action to a store module, and a matching `case` in `subscribeAction` in `AppWebView.vue`.
4. If the code uses IITC functions, make sure it does nothing while IITC is still starting. There are tests for this in
   `tests/unit/events-to-iitc.test.js`.

## Let another website open in the app

Add the host to `INITIAL_INTERNAL_HOSTNAMES` in `app/utils/url-config.js`, and extend `tests/unit/url-config.test.js`.
If
only one plugin needs the site, the plugin should call
[`addInternalHostname`](../files-sharing-logins) instead.
