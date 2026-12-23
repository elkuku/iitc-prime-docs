# Draft: issue for IITC-CE/IITC-Prime

**Title:** Proposal: user and developer documentation for IITC Prime

Hi @modos189,

I have written documentation for IITC Prime and would like to offer it to the project:

- **Website:** https://elkuku.github.io/iitc-prime-docs/
- **Source:** https://github.com/elkuku/iitc-prime-docs

It has three parts: a user guide, a guide for plugin authors (panes, `window.app`, the GM functions) and a guide for people who work on the app. It is marked as an unofficial draft. I wrote it with the help of an AI assistant (Claude).

Most of it was tested in demo mode on Android, and the app was built from a clean clone. iOS, a real sign-in and the end-to-end tests are not tested yet, so corrections are very welcome.

I saw that you recently moved the FAQ into the wiki, so I have three questions:

1. Would you like this as official documentation, or do you prefer everything in the wiki? The pages are mostly plain Markdown, so they can move there.
2. If a site is fine: a `docs/` folder in this repo, or a separate repo in IITC-CE?
3. Which licence should the texts have?

While following the build steps, I noticed two things that may be useful for the README:

- **npm 12 skips install scripts by default.** The Android debug build still succeeds, but the app is then named "app" and has no license list, because the NativeScript hooks are missing. An `allowScripts` section in `package.json` fixes it.
- **The build fails with JDK 27.** It works with JDK 24.

I can open a pull request for these if you like.
