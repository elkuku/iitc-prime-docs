# Example plugin

This plugin keeps a list of the portals you looked at. It is small, but uses what most plugins need: a hook, storage,
a screen of its own, sharing and saving.

![The screen of the example plugin with the buttons Share and Save file and four portals](/images/example-pane.webp){width=270}

**Try it:** copy the link to [recent-portals.user.js](https://elkuku.github.io/iitc-prime-docs/examples/recent-portals.user.js) and
[add it as a plugin](/user/plugins#add-a-plugin). Demo mode is enough to test it.

## The parts

### React to the map

```js
window.addHook('portalDetailLoaded', self.onPortalDetailLoaded);
```

IITC calls the function each time the details of a portal arrive. If a request failed, `success` is false and there are
no details, so check it first.

All hooks are listed in the [IITC API](https://iitc-ce.github.io/ingress-intel-total-conversion/IITC.hooks.html).

### Store the list

The plugin keeps its list in `localStorage`. This works in the app and in browsers, and the app includes it in backups.

Reading is wrapped in `try`, so damaged data cannot stop the plugin.

### Show a screen or a dialog

```js
if (window.useAppPanes()) {
  window.app.addPane(PANE, 'Recent portals', 'history');
  window.addHook('paneChanged', self.onPaneChanged);
} else {
  IITC.toolbox.addButton({ label: 'Recent portals', action: self.showDialog });
}
```

On a phone the plugin gets an entry in the app menu. In a browser and in desktop mode it gets a button that opens a
dialog. Both use the same content.

### Go to a portal

```js
if (window.useAppPanes()) window.show('map');
IITC.portal.zoomToAndShow(portal.guid, [portal.lat, portal.lng]);
```

On a phone, the plugin's screen covers the map. Return to the map first.

### Share and save

The **Share** button only appears if the app offers this function. **Save file** works everywhere: the app opens the
share sheet, a browser downloads the file.

## The complete code

<<< @/public/examples/recent-portals.user.js

## Use it as a starting point

Change these before you publish your own plugin:

- the header: `@id`, `@name`, `@namespace` and `@description`
- the names `recentPortals`, `plugin-recent-portals` and `recent-portals`, so that two plugins do not collide
