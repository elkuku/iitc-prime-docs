# Troubleshooting

Try these first. They solve most problems:

1. Open the menu and tap **Reload**.
2. Close the app completely and open it again.
3. Tap **Update now** in **Settings > Update channel**.

## I cannot sign in

- Check that the Intel map works in your browser: [intel.ingress.com](https://intel.ingress.com/intel). If it does not,
  the problem is not in the app.
- Use **Settings > Clear cookies**, then sign in again.

## The map stays empty

- Look at the [map status](./map#what-the-map-status-means). You may need to zoom in.
- If portals are shown on a grey background, see [the next section](#the-background-map-is-missing).
- On an older Android phone, update **Android System WebView** and **Google Chrome** in Google Play. The app uses them to
  show the map, and very old versions do not work with IITC.

## The background map is missing

You see portals, but no streets. The map provider may be unavailable.

1. Turn on the plugin **OpenStreetMap.org map** in [Plugins](./plugins).
2. Return to the map and open **Layers**.
3. Choose the OpenStreetMap entry under **Base layer**.

In December 2026 this affected the default CartoDB maps: IITC had used up its monthly allowance, which is renewed at the
start of each month.

## "IITC is using an outdated version code"

Niantic has changed the Intel page. Reload the page. If the message comes back, wait 15 to 30 minutes and reload again.

If it still appears after that, IITC may need an update. News is posted in the
[IITC channel on Telegram](https://t.me/iitc_news).

## Something broke after I turned on a plugin

1. Turn the plugin off. If the problem is gone, you have found the cause.
2. If you are not sure which plugin it is, turn off all of them and turn them on again one by one.
3. Tell the plugin's author. The plugin's details often have a button for this.

## A plugin does not appear

Tap **Reload** in the menu. Some plugins only start when the page loads.

## A plugin is not updated

See [Updates and channels](./updates#update-frequency). To force a check, tap **Update now**.

## Still stuck?

[Report the problem](./report-bug), or ask other users on [Reddit](https://www.reddit.com/r/IITC/).
