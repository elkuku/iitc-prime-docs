# Move from IITC Mobile

IITC Mobile is the older Android app. Both apps can be installed at the same time, so you can move without hurry.

IITC Mobile has no backup function of its own. You use a community plugin in both apps instead. It moves what plugins
have saved, such as bookmarks and drawings. It does not move the list of plugins that are turned on.

You need this link:

```text
https://raw.githubusercontent.com/IITC-CE/Community-plugins/master/dist/DanielOnDiordna/backup-restore-alldata.user.js
```

## 1. Save the data in IITC Mobile

1. Open the plugin list. In its menu, tap **Add plugins by URL** and paste the link.
2. Turn on **Backup/restore all data** and return to the map.
3. Open the info screen and tap **Backup/restore all data**.
4. Tap **Backup all data...**, then **Save file**.

Keep the ending `.json` in the file name. Other files are not accepted later.

## 2. Prepare IITC Prime

1. Sign in and turn on the plugins you use.
2. [Add the backup plugin](./plugins#add-a-plugin) with the same link.
3. Return to the map, open the menu and tap **Reload**.

## 3. Load the data

1. Tap the status bar to open **Portal info**, then tap **Backup/restore all data**.
2. Tap **Restore...**, then **Choose File**, and select the file.
3. Tap **Restore all**. A message tells you how many items were restored.
4. Return to the map, open the menu and tap **Reload**.

Check that your bookmarks and drawings are there. You can then delete the backup plugin and uninstall IITC Mobile.

From now on, use the [backup of IITC Prime](./backup), which also includes your plugins.

::: info
Loading the data was tested in IITC Prime 1.4.0 on Android. Saving in IITC Mobile was not tested for this guide.
:::
