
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