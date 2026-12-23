# Mobile interface

On a phone, IITC shows one thing at a time: the map, the portal details, a chat or the screen of a plugin. These views
are called *panes*.

## Choose the right place

| You want to show | Use |
|---|---|
| A list or tool that needs space | A pane |
| A short question or message | A dialog |
| Something about the selected portal | The portal details |
| An action you rarely need | A toolbox button |
| Something on the map | A map layer |

## Add a pane

```js
const PANE = 'plugin-example';

function onPaneChanged(pane) {
  document.getElementById('example-pane')?.remove();
  if (pane !== PANE) return;

  const view = document.createElement('div');
  view.id = 'example-pane';
  view.textContent = 'Hello from my pane';
  document.body.append(view);
}

function setup() {
  if (!window.useAppPanes()) return; // show a dialog instead, see below
  window.app.addPane(PANE, 'Example', 'star');
  window.addHook('paneChanged', onPaneChanged);
}
```

- The app only adds the menu entry. Your plugin creates and removes the content.
- Call `addPane` in `setup`. The list is cleared each time the page loads.
- To open your pane from code, use `window.show('plugin-example')`. To return to the map, use `window.show('map')`.

Parameters and icons are described in the [reference](./window-app#addpane).

### Keep the content visible

The map page extends behind the status bar at the top and the app's panel at the bottom. Without padding, both cover your
content. The app reports the size of these areas as CSS variables:

```css
#example-pane {
  position: absolute;
  inset: 0;
  overflow: auto;
  box-sizing: border-box;
  padding: var(--safe-area-inset-top, 0px) var(--safe-area-inset-right, 0px)
    var(--safe-area-inset-bottom, 0px) var(--safe-area-inset-left, 0px);
}
```

`overflow: auto` lets the user scroll. The page itself does not scroll.

## Dialogs

`window.dialog` works in the app as in a browser.

```js
window.dialog({
  id: 'example-dialog',
  title: 'Example',
  html: content,
});
```

- **Set an `id`.** A second call then replaces the dialog instead of opening another one.
- **Avoid a fixed `width`** that is larger than a phone screen, which is often about 360 pixels wide.
- On Android, the back button closes the dialog on top. You do not have to do anything for that.

## Portal details

Add your own line when the details are shown:

```js
window.addHook('portalDetailsUpdated', ({ guid }) => {
  const line = document.createElement('div');
  line.textContent = `Portal ID: ${guid}`;
  document.querySelector('#portaldetails > .imgpreview')?.after(line);
});
```

## Toolbox buttons

```js
IITC.toolbox.addButton({ label: 'Example', action: () => alert('Hello') });
```

In the app, these buttons are at the bottom of the **Portal info** screen. Few users look there, so use a pane for your
main feature.

## Layers and highlighters

Overlays added with `window.layerChooser.addOverlay` and highlighters appear in the app's **Layers** panel by
themselves.

## Styles for phones

IITC sets the class `smartphone` on `body`:

```css
body.smartphone .example-button {
  min-height: 44px;
}
```

- Make buttons and links at least 44 pixels high.
- Do not rely on hovering or right-clicking. Neither exists on a touch screen.
- The app sets the font size of input fields to at least 16 pixels, so leave enough room.

## Desktop mode

Users can turn on **Desktop mode** in the settings. `useAppPanes()` then returns false and your pane is not available.
Always offer another way, such as a toolbox button that opens a dialog.
