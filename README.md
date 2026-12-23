# IITC Prime documentation (draft)

User and developer guide for [IITC Prime](https://github.com/IITC-CE/IITC-Prime), built with VitePress.

```bash
npm install
npm run dev      # local preview
npm run build    # fails on dead internal links
npm run check:bridge -- /path/to/IITC-Prime    # compares the window.app reference with the code
npm run generate:plugins    # refreshes the plugin catalogue from the IITC release channel
```

Pages are in `docs/user` and `docs/develop`. Add finished pages to the sidebar in `docs/.vitepress/config.mjs`.
