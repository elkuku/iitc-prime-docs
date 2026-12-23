# App guide

This guide is for people who change IITC Prime itself. If you want to write a plugin, use the
[plugin guide](../) instead.

The app is written in JavaScript with [NativeScript](https://docs.nativescript.org/) and Vue 3. One code base builds the
Android and the iOS app. It is licensed under the GPL 3.0, with an
[exception for app stores](https://github.com/IITC-CE/IITC-Prime/blob/master/COPYING.STORE).

## Pages

| Page | Use it to |
|---|---|
| [Set up and build](./setup) | Get the app running on your phone |
| [How the app works](./architecture) | Understand the parts and what happens at start |
| [Plugins and updates inside the app](./plugin-loading) | Follow a plugin from download to the map |
| [Native code and patches](./native-code) | Change something that JavaScript can't do alone |
| [Common changes](./common-changes) | Add a text, a setting or a `window.app` function |
| [Test your change](./tests) | Run the unit and end-to-end tests |
| [Pull requests and releases](./releases) | Get your change into the app |

## Is it the app or IITC?

Prime is a frame around IITC. Much of what you see on the screen comes from other repositories.

| What you want to change | Repository |
|---|---|
| Bottom panel, settings screens, plugin list, sharing, location button | [IITC-Prime](https://github.com/IITC-CE/IITC-Prime) |
| Map, portal details, chat, layers, dialogs, included plugins | [ingress-intel-total-conversion](https://github.com/IITC-CE/ingress-intel-total-conversion) |
| Download and update of plugins, channels, GM functions | [lib-iitc-manager](https://github.com/IITC-CE/lib-iitc-manager) |
| Plugins by the community | [Community-plugins](https://github.com/IITC-CE/Community-plugins) |

A quick test: if the problem also appears with IITC in a desktop browser, it is probably not the app.

## Where things are

| Folder | Content |
|---|---|
| `app/components/` | Screens and their parts, as Vue files |
| `app/store/modules/` | The state of the app, in six Vuex modules |
| `app/utils/bridge/` | Everything that crosses between app and map page |
| `app/utils/manager/` | Plugins and updates |
| `app/utils/webview/` | Settings, cookies, cache and user agent of the web view |
| `app/utils/platform/` | Code that differs between Android and iOS |
| `app/i18n/` | All texts of the app |
| `App_Resources/` | Native projects: manifest, icons, styles, Java and Swift code |
| `patches/` | Corrections to npm packages |
| `tests/` | Unit and end-to-end tests |
| `.github/`, `fastlane/` | Automatic builds and store uploads |
