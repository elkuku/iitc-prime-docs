# Plugins

Plugins add features to the map, such as bookmarks, portal lists or extra layers. The official IITC plugins are
already in the app. You can also add plugins from other authors.

![The Plugins screen with category buttons, the enabled plugins and the full plugin list](/images/plugins.webp){width=270}

## Turn a plugin on or off

1. Open the panel at the bottom of the map and tap **Plugins**.
2. Find the plugin. Tap a category to shorten the list, or use **Search plugins...** to search all categories.
3. Tap the switch next to the plugin.

Plugins that are on also appear at the top of the list, under **Enabled**. The first entry there is IITC itself,
which cannot be turned off.

When you turn a plugin off, the map reloads as you return to it. If a plugin you turned on does not appear, open the
menu and tap **Reload**.

For a list of all official plugins, see the [plugin catalogue](./plugin-catalogue).

::: tip
A dot next to a category name means that a plugin was added to it within the last hour.
:::

## See what a plugin does

Tap the plugin's name. The sheet shows its description, version and author. Depending on the plugin, it also has
buttons to open its homepage, report a problem to its author or share its link.

Touch and hold a plugin to get the same actions as a menu.

## Add a plugin

You can add any IITC plugin whose file name ends in `.user.js`. The
[community plugins page](https://iitc.app/community_plugins) is a good place to look.

::: warning
A plugin can read and change everything on the Intel page while you are signed in. Only add plugins from
authors you trust.
:::

**From a link**

1. Copy the link to the plugin.
2. In **Plugins**, tap **Add plugin**. If you copied a plugin link, it is already filled in.
3. Tap **Load from URL**.
4. Check the name and author, then tap **Install**.

**From a file**

1. In **Plugins**, tap **Add plugin**, then **Choose from files**.
2. Select the file.
3. Check the name and author, then tap **Install**.

The new plugin is turned on right away. A small dot on its icon shows that you added it yourself.

You can also tap a link that ends in `.user.js` on another page and open it with IITC Prime, or use **Paste link** in the
panel.

## Replace an official plugin

If you add a plugin that has the same identity as an official one, your version is used instead. The app calls this
an override and warns you before you install it.

To return to the official version:

1. Tap the plugin's name, then **Remove override**.
2. Turn the plugin on again. It is off after this step.

## Delete a plugin

Tap the plugin's name, then **Delete plugin**. Only plugins you added can be deleted. Official plugins can only be
turned off.

## If something goes wrong

| What you see | What to do |
|---|---|
| "Invalid userscript" when adding a plugin | The link leads to a web page and not to the plugin file. Look for a link that ends in `.user.js`. |
| "Could not enable ..." | The app could not get the plugin. Check your connection and try again. |
| The plugin is on, but nothing changed | Open the panel and tap **Reload**. |
| The map stopped working after you added a plugin | Turn that plugin off. If the map works again, tell the plugin's author. |
