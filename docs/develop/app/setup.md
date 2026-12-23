# Set up and build

These steps were followed in a clean copy on Linux, with the code of 23 December 2026 (shortly after version 1.4.0). The
debug app built without errors. Installing it on a phone was not tested. The iOS steps come from the project's own build
files and were not tested.

## What you need

| Tool | Version | Note |
|---|---|---|
| Node.js | 24 | Used by the project's automatic builds. 26 also worked. |
| JDK | 17 | Used by the automatic builds. 24 also worked, **27 did not**. |
| Android SDK | Platform 36 | Install it with Android Studio, and set `ANDROID_HOME` |
| NativeScript CLI | 9 | `npm install -g nativescript` |

The JDK must be one that Gradle 8.14.3 supports, which means 24 or older. If your system has a newer one, set
`JAVA_HOME`
to an older one before you build.

Check your setup:

```bash
ns doctor android
```

`ns doctor` does not warn about a JDK that is too new.

## Get the code

```bash
git clone https://github.com/IITC-CE/IITC-Prime.git
```

```bash
cd IITC-Prime
```

```bash
npm ci
```

`npm ci` also applies the files in `patches/`. You should see a check mark for each patch.

### With npm 12: allow the install scripts

npm 12 does not run the install scripts of packages by default. It only shows a warning, `install scripts blocked`.
Three
NativeScript packages need these scripts to add their build steps to the `hooks/` folder.

**The build still succeeds without them, but the app is broken:** it is called "app" instead of "IITC Prime Debug", and
the list of licenses is missing.

1. Allow the scripts:

   ```bash
   npm install-scripts approve --all
   ```

2. Run them:

   ```bash
   npm rebuild
   ```

3. Check that a `hooks/` folder now exists.

The first command adds an `allowScripts` section to `package.json`. Leave it out of your commit, unless the project
decides to add it.

## Run the app on Android

1. Connect a phone with USB debugging turned on.
2. Start the app:

   ```bash
   npm run run:android
   ```

The CLI builds the app, installs it and then watches your files. When you save a change, it updates the app.

To build the file without installing it:

```bash
npm run build:android:debug
```

The result is `platforms/android/app/build/outputs/apk/debug/app-debug.apk`.

- The debug app is called **IITC Prime Debug** and has its own ID. It can be installed next to the store version, and
  has
  its own plugins and settings.
- The APK contains code for `arm64-v8a` only. An x86 emulator needs a system image that can run ARM apps.

The first build downloads the current IITC release and packs it into the app, for a first start without internet. The
copy is kept in `node_modules/.cache/`. Delete the file there to get a newer one.

## Run the app on iOS

You need a Mac with Xcode and CocoaPods.

1. Install the plugin that collects the licenses:

   ```bash
   gem install cocoapods-acknowledgements
   ```

2. Start the app:

   ```bash
   npm run run:ios
   ```

## Build types

Two environment variables decide what kind of app you get.

| `BUILD_TYPE` | Name | App ID |
|---|---|---|
| `debug` (default) | IITC Prime Debug | `org.exarhteam.iitcprime.debug` |
| `beta` | IITC Prime Beta | `org.exarhteam.iitcprime.beta` |
| `release` | IITC Prime | `org.exarhteam.iitcprime` |

`APP_ID_SUFFIX` replaces the last part of the ID. With an empty value, the ID has no suffix. The Google Play beta uses
this to share its ID with the release.

Beta and release builds must be signed. Their scripts read `KEYSTORE_PATH`, `KEYSTORE_PASSWORD`, `KEYSTORE_ALIAS` and
`KEYSTORE_ALIAS_PASSWORD`.

## If the build fails

| Problem | What to do |
|---|---|
| `compileDebugJavaWithJavac` fails and mentions `jlink` | Your JDK is too new. Set `JAVA_HOME` to version 17. |
| The app is called "app", or no licenses are shown | [Allow the install scripts](#with-npm-12-allow-the-install-scripts) |
| Strange errors after you changed branches or packages | Run `npm run clean`, then `npm ci`, and build again |
