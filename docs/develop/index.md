# Plugin guide

This guide is for plugin authors who want their plugin to work well in IITC Prime.

**Never written a plugin?** Read
[Your First Plugin](https://github.com/IITC-CE/ingress-intel-total-conversion/wiki/Your-First-Plugin) first. It explains
the basics that apply everywhere.

**Have a plugin that works in the browser?** Start with [How plugins run in Prime](./how-plugins-run), then
[test it on a device](./testing).

## Pages

| Page | Use it to |
|---|---|
| [How plugins run in Prime](./how-plugins-run) | Learn what differs from a browser |
| [Example plugin](./example) | See a complete plugin with its own screen, storage and sharing |
| [Test on a device](./testing) | Load your code, see errors and use developer tools |
| [Mobile interface](./mobile-interface) | Add a screen, a button or a dialog that fits a phone |
| [Files, sharing and logins](./files-sharing-logins) | Save and open files, share text, use a service with a login |
| [Storage and GM functions](./storage-gm) | Keep data and load data from other servers |
| [`window.app` reference](./window-app) | Look up a function of the app |
| [Publish a plugin](./publish) | Let others install and update your plugin |

Want to change the app itself? Read the [app guide](./app/).

## Documentation elsewhere

- [IITC API](https://iitc-ce.github.io/ingress-intel-total-conversion/): generated reference of the IITC core. It
  describes the development version, see [Release and beta](./how-plugins-run#release-and-beta).
- [Plugin migration guide](https://github.com/IITC-CE/ingress-intel-total-conversion/wiki/IITC-plugin-migration-guide):
  new names of older IITC functions
- [lib-iitc-manager](https://iitc-ce.github.io/lib-iitc-manager/): the library that downloads and updates plugins
