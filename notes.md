
# How to start appium
```
appium
```

## With a specified port
```
appium server -p 4724
```

# How to check driver config
```
appium driver doctor <driver>
```

# How to check udid of android emulator
```
adb devices
```

# Setup Appium Inspector for Cashew budget app
API 35 - Google Play ARM 64 v8a System Image

# Locating selectors - Android uiautomator

```
const selector = 'new UiSelector().text("Cancel").className("android.widget.Button")'
const button = await $(`android=${selector}`)
await button.click()
```

## UiSelector

Try UiSelector class public methods to find the element

https://webdriver.io/docs/selectors/#android-uiautomator
https://developer.android.com/reference/androidx/test/uiautomator/UiSelector

# How to setup parallel tests for appium

1. Start X amount of appium servers
2. Set the `maxInstances` to the amount of appium servers running
3. Set X number of capabilities inside wdio.conf, each with one of the appium port numbers
4. Set the udid of each capability to connect to a device

# How to inspect element on iOS
https://medium.com/@zorozeri/inspecting-ios-apps-element-with-appium-appium-inspector-1c1e2643af20

# Cross platform selector guides

https://mastersoftwaretesting.com/automation-academy/mobile-automation/appium-complete-guide

https://webdriver.io/docs/mcp/selectors#web-selectors

https://webdriver.io/docs/selectors#accessibility-id

# Reporter

Current wdio version = v9

HTML reporter for v9
https://www.npmjs.com/package/wdio-html-nice-reporter

HTML reporter for v10
https://webdriver.io/docs/html-reporter

Cucumberjs json reporter
https://webdriver.io/docs/cucumberjs-json-reporter

# Appium inspector for iOS

Reference
https://medium.com/@zorozeri/inspecting-ios-apps-element-with-appium-appium-inspector-1c1e2643af20

Capabilities

iOS
```
{
  "platformName": "iOS",
  "appium:platformVersion": "18.1",
  "appium:deviceName": "iPhone 16",
  "appium:automationName": "XCUITest",
  "appium:udid": "your-identifier-obtained-from-xcode",
  "appium:bundleId": "com.saucelabs.mydemoapp.rn"
}
```

Android
```
{
  "platformName": "Android",
  "appium:automationName": "UiAutomator2",
  "appium:udid": "emulator-5554",
  "appium:app": "/Users/denver/code/test-appium/android-app.apk",
  "appium:appPackage": "com.saucelabs.mydemoapp.android",
  "appium:appActivity": "com.saucelabs.mydemoapp.android.view.activities.SplashActivity",
  "appium:appWaitActivity": "com.saucelabs.mydemoapp.android.view.activities.SplashActivity,com.saucelabs.mydemoapp.android.view.activities.MainActivity",
  "appium:appWaitDuration": 30000
}
```

- Download `.zip` output of the build and install on simulator device
- Property `appium:bundleId` can be found on xcode project -> singing and capabilities

## Appium capability reference

There is no single capability list that applies to every Appium session: the
Appium server handles common capabilities, and each driver adds its own.
Capabilities not recognized by the server are forwarded to the active driver.
Use only capabilities relevant to the selected driver and session.

Appium-specific capability names use the `appium:` prefix. The prefix may be
omitted inside an `appium:options` object. If a capability is specified both
inside and outside `appium:options`, the value inside the object takes
precedence.

### Common Appium capabilities

- `platformName` — platform name, for example `Android` or `iOS`.
- `appium:automationName` — driver name, for example `UiAutomator2` or
  `XCUITest`.
- `appium:deviceName`, `appium:platformVersion`, `appium:udid` — device
  selection.
- `browserName` — browser to automate instead of a native app.
- `appium:app` — path or URL of the application to install.
- `appium:autoWebview` — switch to a webview after session startup.
- `appium:fullReset`, `appium:noReset` — app/device reset behavior; mutually
  exclusive.
- `appium:language`, `appium:locale`, `appium:orientation` — device settings.
- `appium:newCommandTimeout` — seconds to wait for another client command
  before ending the session.
- `appium:printPageSourceOnFindFailure` — print page source when element
  lookup fails.
- `webSocketUrl` — request WebDriver BiDi support.
- `appium:eventTimings` — deprecated; use the Appium event-timing endpoint
  instead.
- `appium:autoLaunch` — deprecated.
- `pageLoadStrategy` — WebDriver page load strategy.
- `appium:options` — container for grouping Appium capabilities, not a
  capability to configure independently.

### UiAutomator2 capabilities

These are supported by the installed `appium-uiautomator2-driver` v8.7.3.
The standard capabilities above are omitted here when already listed.

- **App and activity launch:** `appium:appPackage`, `appium:appActivity`,
  `appium:appWaitPackage`, `appium:appWaitActivity`,
  `appium:appWaitDuration`, `appium:appWaitForLaunch`,
  `appium:autoGrantPermissions`,
  `appium:intentAction`, `appium:intentCategory`, `appium:intentFlags`,
  `appium:optionalIntentArguments`, `appium:otherApps`,
  `appium:remoteAppsCacheLimit`, `appium:allowTestPackages`,
  `appium:enforceAppInstall`, `appium:forceAppLaunch`,
  `appium:shouldTerminateApp`, `appium:dontStopAppOnReset`.
- **Device, settings, and lock screen:** `appium:skipDeviceInitialization`,
  `appium:skipSettingsAppReinstall`, `appium:skipUnlock`,
  `appium:unlockType`, `appium:unlockKey`, `appium:unlockStrategy`,
  `appium:unlockSuccessTimeout`, `appium:hideKeyboard`,
  `appium:gpsEnabled`, `appium:mockLocationApp`, `appium:timeZone`,
  `appium:localeScript`, `appium:disableWindowAnimation`,
  `appium:disableSuppressAccessibilityService`,
  `appium:ignoreHiddenApiPolicyError`.
- **Emulator / AVD:** `appium:avd`, `appium:avdArgs`, `appium:avdEnv`,
  `appium:avdLaunchTimeout`, `appium:avdReadyTimeout`,
  `appium:isHeadless`, `appium:allowDelayAdb`, `appium:networkSpeed`,
  `appium:injectedImageProperties`.
- **ADB / installation:** `appium:adbPort`, `appium:adbExecTimeout`,
  `appium:adbListenAllNetwork`, `appium:remoteAdbHost`,
  `appium:buildToolsVersion`, `appium:androidInstallTimeout`,
  `appium:allowOfflineDevices`, `appium:skipServerInstallation`,
  `appium:uiautomator2ServerInstallTimeout`,
  `appium:uiautomator2ServerLaunchTimeout`,
  `appium:uiautomator2ServerReadTimeout`, `appium:systemPort`,
  `appium:suppressKillServer`, `appium:useKeystore`,
  `appium:keystorePath`, `appium:keystorePassword`,
  `appium:keyAlias`, `appium:keyPassword`, `appium:noSign`,
  `appium:uninstallOtherPackages`, `appium:userProfile`,
  `appium:unicodeKeyboard`.
- **Logging and screenshots:** `appium:skipLogcatCapture`,
  `appium:clearDeviceLogsOnStart`, `appium:logcatFormat`,
  `appium:logcatFilterSpecs`, `appium:mjpegScreenshotUrl`,
  `appium:mjpegServerPort`.
- **Web / Chrome:** `appium:autoWebviewName`,
  `appium:autoWebviewTimeout`, `appium:ensureWebviewsHavePages`,
  `appium:enableWebviewDetailsCollection`,
  `appium:extractChromeAndroidPackageFromContextName`,
  `appium:nativeWebScreenshot`, `appium:webviewDevtoolsPort`,
  `appium:chromeOptions`, `appium:chromeLoggingPrefs`,
  `appium:chromedriverArgs`, `appium:chromedriverChromeMappingFile`,
  `appium:chromedriverDisableBuildCheck`,
  `appium:chromedriverExecutable`, `appium:chromedriverExecutableDir`,
  `appium:chromedriverForwardBiDi`, `appium:chromedriverGrantPermissions`,
  `appium:chromedriverPort`, `appium:chromedriverPorts`,
  `appium:chromedriverUseSystemExecutable`,
  `appium:recreateChromeDriverSessions`, `appium:showChromedriverLog`.

For Android, the capabilities in the sample above (`platformName`,
`appium:automationName`, `appium:udid`, `appium:app`,
`appium:appPackage`, `appium:appActivity`, `appium:appWaitActivity`, and
`appium:appWaitDuration`) are the relevant starting set.

### Official references

- [Appium server capabilities](https://appium.io/docs/en/latest/reference/session/caps/)
- [Appium capability guide](https://appium.io/docs/en/latest/guides/caps/)
- [UiAutomator2 driver capabilities](https://github.com/appium/appium-uiautomator2-driver/blob/master/docs/reference/capabilities.md)
- [XCUITest driver capabilities](https://github.com/appium/appium-xcuitest-driver/blob/master/docs/reference/capabilities.md) (iOS; driver-specific and not installed in this project)

# Running iOS test on simulator
You need to install the app on the simulator device first before running the test, else it will fail

# Comparing screenshots between Android and iOS

## Process
1. Start Appium (see "How to start appium") and open the app on both devices
2. Go to the same page on both platforms, e.g. the Products page
3. Take a screenshot on each platform (e.g. with the wdio MCP `get_screenshot` tool or `driver.saveScreenshot()`)
4. Save them in `reports/screenshots/compare/` as `<page>-android.png` and `<page>-ios.png`
```
reports/screenshots/compare/products-android.png
reports/screenshots/compare/products-ios.png
```
5. Make sure Docker Desktop is running, then build the side by side image
```
npm run compare:screenshots -- products
```
6. Open the result: `reports/screenshots/compare/products-compare.png`
   - Android on the left, iOS on the right, each labelled at the top

Note: `reports/` is in `.gitignore`, so the screenshots are not committed

## How the Docker setup works

Files are in `docker/screenshot-compare/`

### Dockerfile
- `FROM alpine:3.20`: small Linux base image
- `apk add imagemagick font-dejavu`: ImageMagick joins the images, DejaVu is the font for the labels
- Copies `compare.sh` into the image as the `compare-screenshots` command
- `WORKDIR /work`: the project folder is mounted here when the container runs
- `ENTRYPOINT ["compare-screenshots"]`: any argument after the image name is passed to the script, e.g. the page name

### compare.sh
1. Takes the page name as the first argument, e.g. `products`
2. Looks for `<page>-android.png` and `<page>-ios.png` in `/work/reports/screenshots/compare`
   (change the folder with the `COMPARE_DIR` env var)
3. Stops with "Missing screenshot: ..." if either file is not there
4. Runs ImageMagick (`magick`) on each screenshot:
   - `-resize x2000`: scales both to the same height
   - `-splice 0x100`: adds a white band on top for the label
   - `-annotate`: writes "Android" or "iOS" in the band
5. `+smush 40`: joins both images side by side with a 40px gap
6. Saves `<page>-compare.png` in the same folder

### npm script (package.json)
```
docker build -q -t screenshot-compare docker/screenshot-compare && docker run --rm --user "$(id -u):$(id -g)" -v "$PWD:/work" screenshot-compare
```
- `docker build -q -t screenshot-compare`: builds the image (cached after the first build, so it's quick)
- `--rm`: deletes the container after it finishes
- `--user "$(id -u):$(id -g)"`: runs as your user so the output file isn't owned by root
- `-v "$PWD:/work"`: mounts the project folder so the container can read and write the screenshots
- `-- <page>` after `npm run compare:screenshots` is added to the end of the command and becomes the script's argument

### Running it without npm
```
docker build -t screenshot-compare docker/screenshot-compare
docker run --rm --user "$(id -u):$(id -g)" -v "$PWD:/work" screenshot-compare products
```
