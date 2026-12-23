# Test on a device

You need no Ingress account for a first test: [demo mode](/user/first-start#try-the-demo) runs your plugin with invented
data.

## Load your plugin

### Android, over USB

This is the fastest way if you change the code often. You need
[`adb`](https://developer.android.com/tools/adb) and USB debugging turned on.

1. Start a web server in the folder with your plugin:

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

2. Let the phone reach this server under its own `localhost`:

   ```bash
   adb reverse tcp:8000 tcp:8000
   ```

3. Open the plugin in the app. Replace the file name with yours:

   ```bash
   adb shell am start -a android.intent.action.VIEW -d http://localhost:8000/my-plugin.user.js org.exarhteam.iitcprime
   ```

4. Tap **Install** and return to the map.

### Without a cable, and on iOS

Put the file on a website or in a public Git repository and [add it by link](/user/plugins#add-a-plugin). You can also
send the file to the phone and choose **Add plugin > Choose from files**.

## Load a new version

1. Install the plugin again in the same way. It replaces the old one as long as `@name` and `@namespace` stay the same.
2. Return to the map, open the menu and tap **Reload**.

Without the reload, the old code keeps running. If you still see old code afterwards, close the app completely and open
it again.

::: tip
Raise `@version` with every change. The install window shows it, so you can see that the new file arrived.
:::

## Find errors

### In the app

Open the menu and tap **Debug**. You see the console output of the page. In the field at the bottom you can run
JavaScript, for example:

```js
window.bootPlugins.info.map(i => [i.script?.name, i.error && String(i.error)])
```

This lists all plugins that were started and the error of each plugin that failed.

### With developer tools on a computer

You can inspect the page like a normal website, with breakpoints, elements and network requests. The version from the
store allows this.

**Android:** connect the phone over USB with USB debugging on. Open `chrome://inspect` in Chrome on the computer and
choose the Intel page under IITC Prime.

**iOS:** you need a Mac. Turn on **Web Inspector** in the Safari settings of the phone, connect it, and choose the page
in the **Develop** menu of Safari. This was not tested for this guide.

::: warning
While you are signed in, the developer tools have full access to your Intel session. Do not share recordings or exports
of network requests.
:::

## Test a change to IITC or an official plugin

Use your own update channel. It replaces IITC and all official plugins with your build. You need Python and Node.js.

1. Get the source code and build it:

   ```bash
   git clone https://github.com/IITC-CE/ingress-intel-total-conversion.git
   ```

   ```bash
   cd ingress-intel-total-conversion && npm install
   ```

   ```bash
   ./build.py dev && ./web_meta_gen.py dev
   ```

   The second command creates `meta.json`. The app does not accept the channel without it.

2. Start the server and connect the phone:

   ```bash
   ./web_server_local.py dev
   ```

   ```bash
   adb reverse tcp:8000 tcp:8000
   ```

3. In the app, open **Settings > Update channel**, choose **Custom** and enter `http://localhost:8000`.
4. Tap **Update now**, return to the map and tap **Reload** in the menu.

After each change, run the build command again and repeat step 4. Choose **Release** when you are done.

To test a pull request without building it, use an address like
`https://iitc.app/build/artifact/PR1025`, with the number of the pull request. Not every pull request has a build.

::: info
The build and the format of the channel were checked. Switching the app to it was not tested for this guide.
:::

## Checklist

- The plugin starts without errors in the release channel.
- It works after **Reload**, and after closing and opening the app.
- Its screen is usable on a narrow phone, in both orientations.
- It works with **Desktop mode** turned on.
- It still works in a desktop browser.
