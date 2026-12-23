# Files, sharing and logins

## Save a file

```js
window.saveFile(JSON.stringify(data), 'my-data.json', 'application/json');
```

In the app, the share sheet opens and the user chooses where the file goes. In a browser, the file is downloaded.

- **Only text works in the app.** Convert images or other binary data to text first, for example to a data URL.
- You do not learn whether the user saved the file or cancelled.
- A normal download link (`<a download>`) is not a replacement. Use `saveFile`.

## Open a file

```js
L.FileListLoader.loadFiles({ accept: 'application/json' }).on('load', event => {
  const data = JSON.parse(event.reader.result);
  console.log(event.file.name, data);
});
```

Call this directly from a click. Browsers block a file selection that starts by itself.

Check the content before you use it. The user can choose any file.

## Share text

```js
if (window.app?.shareString) {
  window.app.shareString('Text to share');
} else {
  window.dialog({ title: 'Export', text: 'Text to share' });
}
```

## Copy text

```js
if (window.app?.copy) {
  window.app.copy(text);
} else {
  navigator.clipboard.writeText(text);
}
```

The app shows a short confirmation by itself.

## Share a place

```js
window.app?.intentPosLink?.(lat, lng, window.map.getZoom(), 'Name of the place', false);
```

This opens the same menu as **Share portal**. See the [reference](./window-app#intentposlink) for portals.

## Let a login page open in the app

By default, pages of other websites open in the system browser. A login there does not reach your plugin. Allow the
domain in `setup`:

```js
window.app?.addInternalHostname?.('login.example.com');
```

- Call it on every start. The list is cleared each time the page loads.
- Subdomains are included.
- The sign-in pages of Google, Apple and Niantic are already allowed.
- `window.open` then opens the page in a window inside the app.

Only allow domains you control or trust.
