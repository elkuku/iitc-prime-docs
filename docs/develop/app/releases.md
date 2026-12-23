# Pull requests and releases

## Send a pull request

1. Fork the [repository](https://github.com/IITC-CE/IITC-Prime) and create a branch from `master`.
2. Make your change. Keep unrelated changes in separate pull requests.
3. Format the files you changed:

   ```bash
   npx prettier --write app/path/to/file.js
   ```

   Don't use `npm run format`. It would also change files that you didn't touch.
4. Run the [tests](./tests).
5. Open a pull request to `master`.

For a larger change, open an [issue](https://github.com/IITC-CE/IITC-Prime/issues) first.

**Commit messages** follow the form `type(area): what changes`:

```text
fix(plugins): unregister disabled plugins on iOS
feat(settings): show update check status and failures
```

**New source files** start with the license line that the other files have.

### What happens then

GitHub runs the unit tests and builds the debug app for Android. A comment in the pull request links to the APK, so
others
can try your change. There is no automatic iOS build for pull requests.

## Builds

| Event | Android | iOS |
|---|---|---|
| Pull request | Debug APK | none |
| Change on `master` | Beta: APK for the website, Google Play beta | TestFlight |
| New tag | Release: APK and AAB on GitHub, Google Play | App Store, waits for review |

Every change on `master` therefore goes to the beta testers. The uploads run only where the project has turned them on.

## Make a release

This part is for maintainers.

1. On a new branch, raise the version:

   ```bash
   npm run version:minor
   ```

   Use `version:patch` or `version:major` where that fits. The command changes `package.json`, creates a commit and a
   tag
   on your computer. It also changes `Info.plist`, but only after the commit. The commit for 1.4.0 left that file out,
   because the automatic build sets the iOS version itself.
2. Open a pull request, and merge it.
3. Push a tag with the plain version number, such as `1.4.0`. It must point to the commit on `master`. This starts the
   release builds.

The tag from step 1 points to the commit on your branch. For 1.4.0, the tag was placed on the merge commit instead.

**Version numbers:** the visible version comes from `package.json`. If that version is already released, beta builds
show
the next patch number. The internal number comes from the time of the last commit, so it always grows.

## Build in a fork

Pull request builds work in a fork without any setup. For signed builds, add these in the repository settings under
**Secrets and variables > Actions**:

| Purpose | Secrets | Variables |
|---|---|---|
| Sign Android builds | `ANDROID_KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEYSTORE_ALIAS`, `KEYSTORE_ALIAS_PASSWORD` | |
| Google Play | `GOOGLE_PLAY_ACCOUNT` | `GOOGLE_PLAY_ENABLED` |
| App Store | `APPLE_TEAM_ID`, `IOS_CERTIFICATE_BASE64`, `IOS_CERTIFICATE_PASSWORD`, `IOS_PROVISIONING_PROFILE_BASE64`, `KEYCHAIN_PASSWORD`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_CONTENT_BASE64` | `APP_STORE_ENABLED`, `TESTFLIGHT_GROUPS` |
| Crash reports | `SENTRY_ORG_SLUG`, `SENTRY_PROJECT_SLUG`, `SENTRY_AUTH_TOKEN`, `SENTRY_DSN_ANDROID`, `SENTRY_DSN_IOS` | |
| Send builds to a website | `API_TOKEN_GITHUB` | `WEBSITE_REPO` |

The beta and release scripts include crash reports. Without the Sentry secrets, the build may fail; this was not tested.
