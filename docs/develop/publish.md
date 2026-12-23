# Publish a plugin

## Prepare the header

```js
// ==UserScript==
// @id             my-plugin
// @name           IITC plugin: My plugin
// @category       Info
// @version        1.0.0
// @namespace      https://github.com/your-name/your-repo
// @description    One sentence that says what the plugin does.
// @author         Your name
// @updateURL      https://example.com/my-plugin.meta.js
// @downloadURL    https://example.com/my-plugin.user.js
// @homepageURL    https://github.com/your-name/your-repo
// @issueTracker   https://github.com/your-name/your-repo/issues
// @icon           https://example.com/my-plugin.png
// @match          https://intel.ingress.com/*
// @match          https://intel-x.ingress.com/*
// @grant          none
// ==/UserScript==
```

| Entry | Effect in IITC Prime |
|---|---|
| `@name`, `@namespace` | Together they identify the plugin. If you change one, users get a second plugin instead of an update. |
| `@category` | The category in the plugin list. Without it: **Misc**. |
| `@description`, `@author`, `@icon` | Shown in the list and in the plugin's details |
| `@homepageURL`, `@issueTracker` | Add the buttons for the homepage and for reporting problems |
| `@updateURL`, `@downloadURL` | Needed for automatic updates. **Both** must be present. |

The app removes `IITC plugin: ` from the start of the name.

Existing categories: Cache, Controls, Draw, Highlighter, Info, Keys, Layer, Map Tiles, Misc, Portal Info, Tweaks.

## How updates work

By default, the app checks once a day:

1. It downloads the file at `@updateURL` and compares `@version` with the installed one.
2. If the version is different, it downloads `@downloadURL` and replaces the plugin.

- **Change `@version` for every release.** Otherwise nobody gets the update.
- Any different version counts, even a lower one.
- `@updateURL` can point to a small file that contains only the header, or to the plugin itself.

## Where to publish

### On your own

Put the file at a public address that ends in `.user.js`. Users add it with that link.

### In the community catalogue

The [community plugins page](https://iitc.app/community_plugins) lists plugins by many authors. Your code stays in your
own repository.

1. Fork [Community-plugins](https://github.com/IITC-CE/Community-plugins).
2. Create the file `metadata/your-name/my-plugin.yml`:

   ```yaml
   updateURL: https://example.com/my-plugin.meta.js
   downloadURL: https://example.com/my-plugin.user.js
   ```

3. Add [anti-features](#anti-features), if any.
4. Open a pull request.

All possible entries are described in
[CONTRIBUTING.md](https://github.com/IITC-CE/Community-plugins/blob/master/CONTRIBUTING.md).

### As an official plugin

Official plugins are part of the IITC repository and are built into the app. Read
[Contributing to IITC-CE](https://github.com/IITC-CE/ingress-intel-total-conversion/wiki/Contributing-to-IITC%E2%80%90CE)
and ask the maintainers first.

## Anti-features

Some functions increase the risk for users, because they break the Ingress Terms of Service more clearly. The community
catalogue requires you to declare them:

| Name | Meaning |
|---|---|
| `scraper` | Requests more data than the user asked for |
| `highLoad` | Sends far more requests than normal use |
| `export` | Lets users export Niantic data |

## Before you publish

- Go through the [test checklist](./testing#checklist).
- Remove test output, keys and private data from the code.
- Say in the description if the plugin contacts another server.
