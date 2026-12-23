# Storage and GM functions

## Which storage to use

Use `localStorage`. It works the same in the app and in browsers, and it is available from the first line of your plugin.

```js
localStorage.setItem('plugin-example', JSON.stringify(data));
const stored = JSON.parse(localStorage.getItem('plugin-example'));
```

- Start the key with `plugin-` and your plugin's name.
- Demo mode has its own storage, separate from the real map.
- [Backups](/user/backup) include it, for the map that is open at that moment.
- Never store passwords or tokens for important accounts. Every plugin can read this storage.

## Supported GM functions

GM functions come from browser extensions such as Tampermonkey. IITC Prime supports a small part.

| Function | In IITC Prime |
|---|---|
| `GM_info` | Yes. `GM_info.script` contains the header. |
| `GM_getValue`, `GM_setValue` | Yes, see [Values arrive late](#values-arrive-late) |
| `GM.getValue`, `GM.setValue`, `GM.deleteValue`, `GM.listValues` | Yes, they return promises |
| `GM_xmlhttpRequest`, `GM.xmlHttpRequest` | Partly, see [Requests to other servers](#requests-to-other-servers) |
| `unsafeWindow` | Yes, same as `window` |
| `GM_deleteValue`, `GM_listValues` | **No.** Use the forms with a dot. |
| `GM_addStyle`, `GM_registerMenuCommand`, `GM_getResourceText` | **No** |
| `GM_openInTab`, `GM_setClipboard`, `GM_notification` | **No.** The forms with a dot exist but do nothing. |

Calling a function that does not exist stops your plugin. Check first:

```js
if (typeof GM_addStyle === 'function') GM_addStyle(css);
```

### Ask for permission in the header

Each function needs its own `@grant` line. Without it, reading a value returns `undefined` and requests are not sent.

```js
// @grant GM_getValue
// @grant GM_setValue
// @grant GM_xmlhttpRequest
```

### GM functions do not reach the wrapper

The usual wrapper puts your code into the page as a new script. GM functions are not visible there. If you need them, add
`setup` without the wrapper:

```js
function setup() {
  const count = GM_getValue('count', 0) + 1;
  GM_setValue('count', count);
}

setup.info = { script: GM_info.script };
unsafeWindow.bootPlugins = unsafeWindow.bootPlugins || [];
unsafeWindow.bootPlugins.push(setup);
if (unsafeWindow.iitcLoaded) setup();
```

Inside `setup`, use `unsafeWindow` instead of `window` for IITC functions. In the app both are the same, but in a browser
extension they are not. Test such a plugin in both.

## Values arrive late

The app loads stored GM values after your plugin has started. In our test:

| Where | Result of `GM_getValue('count', 0)` |
|---|---|
| First lines of the plugin | Always the default, even if a value was stored |
| In `setup` | The stored value |

`GM.getValue` has the same problem. It does not wait for the values.

**Read values in `setup` or later, never before.** Even there, nothing guarantees that they have arrived. If losing data
would be bad, use `localStorage` instead.

## Requests to other servers

`GM_xmlhttpRequest` can load data from servers that do not allow normal requests from the Intel page.

```js
GM_xmlhttpRequest({
  url: 'https://example.com/data.json',
  timeout: 10000,
  onload: response => {
    if (response.status !== 200) return showError(response.status);
    useData(JSON.parse(response.responseText));
  },
});
```

It differs from browser extensions:

- **`onerror` and `ontimeout` are never called.** If the server cannot be reached, nothing happens. Use your own timer if
  the user is waiting.
- `onload` also runs for errors such as 404. Check `status`.
- Only text is returned. `responseType` and `binary` have no effect.
- `onprogress`, `onabort` and cancelling do not work.

If the server allows it (CORS), use the normal `fetch`. It reports errors and works everywhere.

::: warning
Do not send Intel data to a server without telling the user. The community catalogue
[requires you to declare it](./publish#anti-features).
:::
