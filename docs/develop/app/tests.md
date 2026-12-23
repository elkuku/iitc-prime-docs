# Test your change

## Unit tests

```bash
npm test
```

They need no phone and finish in seconds. On 23 December 2026, all 96 tests passed.

The tests are in `tests/unit/` and use [Vitest](https://vitest.dev/). They cover code without NativeScript: rules for
addresses, order of plugins, icons, commands to the map and the tile proxy. If you write logic that needs no phone, put
it
in a file without NativeScript imports. Then you can test it here.

## See errors

- **In the terminal:** `npm run run:android` shows the messages of the app.
- **In the app:** the [debug console](../testing) shows messages from the page and the app.
- **Map page on Android:** open `chrome://inspect` in Chrome on your computer.
- **Code of the app:** `ns debug android` prints an address for Chrome's developer tools.

## Test on a phone

The demo mode is enough for most changes and needs no account. Check these points when your change touches them:

- Start the app after it was closed completely
- Reload the map from the app
- Turn a plugin on and off
- Rotate the phone, and open the keyboard
- Leave the app and come back
- Use the back button on Android
- The other system, Android or iOS. If you can't test it, say so in the pull request.

## End-to-end tests

These tests start the debug app and use it like a person would. They check the bottom panel, the layout and where links
open. They need an Android emulator or an iOS simulator, and use the demo server.

**Use an emulator without personal data.** The tests install the debug app and give it all permissions.

1. Install the test tools:

   ```bash
   npm --prefix tests/e2e install
   ```

2. Build the app:

   ```bash
   npm run build:android:debug
   ```

3. Start an emulator with Google Chrome, then run the tests:

   ```bash
   npm run e2e:android
   ```

For iOS, use `ns build ios` and `npm run e2e:ios`. Pictures of failed tests are saved in `tests/e2e/artifacts/`.

These tests don't run automatically on pull requests. They were not run for this guide.
