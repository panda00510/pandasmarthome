---
title: Android signage on RK3568 boards and tablets
heading: Android signage on RK3568 boards and tablets
description: Panda Signage installs as an Android app on RK3568 boards and tablets. When you do not reflash, and when a custom system image is a separate job.
published: 2026-11-29
updated: 2026-11-30
points: Panda Signage is an APK on Android 11 or later, so a normal install does not replace the board's system image | An RK3568 board, a tablet and a commercial Android display can run the same app; check the Android version before you buy the box | Reflashing is its own scope, for boards that cannot install an app or return to a vendor launcher after reboot
---
An RK3568 board, an Android tablet and a commercial display with Android built in can all run Panda Signage, because the player is an app installed on Android 11 or later. Installing that app does not mean reflashing the board. Reflashing replaces the Android system image, and that is a different job, done only when the image that shipped will not run the app.

## What is an RK3568 signage player?

It is a small computer, built around Rockchip's RK3568, that a board maker sells as a player behind a TV or inside a commercial screen. Rockchip's page for the RK3568J, the industrial part in this family, lists a quad-core Arm Cortex-A55, a Mali-G52 GPU, and hardware decoding of H.265, H.264 and VP9 at 4K and 60 frames a second ([RK3568J](https://www.rock-chips.com/a/en/products/RK35_Series/2022/0209/1502.html)). That is the chip family. The Android version, the memory and the ports are the board maker's choices, and they differ from box to box. Treat a vendor's "2 GB, Android 11" line as that vendor's configuration, and read the label on the unit you are about to buy.

Panda Signage needs Android 11 or later. We have built apps on RK3568 boards, so we know the chip is a normal Android target. We still check the image on the board in front of us before anyone mounts it behind a screen.

## Do you have to reflash the board to run Panda Signage?

No. The player is an Android application package, an APK, installed on the system the board already runs. Android's own documentation describes an app as components installed on a device that already has the system ([application fundamentals](https://developer.android.com/guide/components/fundamentals)). Replacing the system image is a separate operation: it is how a manufacturer, or a project that needs it, builds and flashes Android itself ([building Android](https://source.android.com/docs/setup/build/building)).

We have modified Android system images for players that must boot into one app, hide a stock launcher, or skip a setup wizard the vendor left on the image. That work is scoped on its own, because a flash can erase what is on the board and the board maker's recovery steps are not the same from one box to the next. For Panda Signage, the usual path is: the board already runs Android 11 or later, we install the app, and the app starts when the player powers on.

Many commercial images have no Play Store. That does not block an APK installed from a file, as long as the image allows it. A locked image that refuses any install is the case where we talk about a different image, not where we promise the app will still go on.

## How does an RK3568 board compare with a tablet?

Same app, different box. Pick the box for where it lives and how it is powered.

- **RK3568 player:** a small board behind a TV or monitor, usually with no battery, left on for the day. Check the Android version, whether an APK can be installed, and that it can start the app on boot. A network cable is the stable choice. Confirm portrait or landscape before the screen is made.
- **Android tablet:** a touch screen with a battery. Fine when someone must tap the screen, and a poor choice when it stays plugged in on a wall all day: the battery wears, and a consumer tablet still wants system updates and a home screen. Our note on [using a tablet as a Home Assistant panel](/guides/home-assistant-touch-panel-buy-or-build/) is about that home-dashboard job, which is a different app.
- **Commercial Android display:** the screen and the player in one chassis, Android built in. Same requirement: Android 11 or later, and a way to install and start the app. Other player platforms are assessed on request. We do not list them as supported until that check is done.

A small counter screen, such as a queue number or a menu with a few lines, is often an ESP32 device rather than an RK3568 player. That is [custom hardware](/custom-hardware/), not this app.

## Can one console cover more than one site?

Yes. Panda Signage is built for many screens and more than one site, from one browser: screens grouped by site, and each person limited to what their role allows. Content is cached on the player, so a dropped connection does not blank the screen, and a player can also be updated from a USB pack. The management console is in English and Simplified Chinese.

What each screen should show, who updates it, and what happens when the network drops are covered in [digital signage for a small office or shop](/guides/digital-signage-small-office-shop-singapore/). Indicative setup prices, and what is not included, are on the [Panda Signage](/signage/) page. A menu or price list for a shop is under [digital menu screens](/signage/#menus) on that page. This guide does not repeat the prices.

## When is a custom Android image the right job?

When the stock image cannot do one of these, and the board maker will not fix it:

- It will not install an APK at all.
- It returns to the vendor's own launcher or signage app after every reboot, so your app does not stay in front.
- The Android version is older than 11, and there is no update from the maker.
- The player must start with your boot screen and without a setup wizard a stranger can open.

We have modified Android images for that kind of constraint, and we have developed the application side on RK3568 boards. Say which of those four you have hit. Flashing a new image "to be sure" adds risk and time when the stock image already installs and launches the app.

## What should you check before buying a player?

Check the unit, not the chip name. Two RK3568 boxes can ship different Android builds.

1. The Android version is 11 or later.
2. You can install an APK, including on an image with no Play Store.
3. The app can start on boot and stay there.
4. There is a place for power and, preferably, a network cable behind the screen.
5. The screen orientation matches the layout you will design.
6. Someone on your side is named to update the content. A player with no owner goes stale. See the [small-office signage guide](/guides/digital-signage-small-office-shop-singapore/) for what makes updating realistic.

If the room also needs the display, the microphones and the lights on one panel, that is [AV control for meeting rooms and hotels](/guides/av-control-meeting-rooms-hotels-singapore/), not a second signage screen.

## Common questions

### Will any RK3568 box run Panda Signage?

Only if it runs Android 11 or later and allows an APK to be installed and started on boot. The chip name on its own is not enough. We check that before a box is mounted.

### Do you root the player?

Installing an APK uses the Android install path. It does not require replacing the system. A board that blocks installs is a candidate for a different image, scoped separately, not for an improvised workaround on site.

### Can one server run screens in more than one building?

Yes. Sites are separate in the console, and a person sees only the sites their role allows. Each player keeps a local copy of its content. Hosting the server yourself, or having us host it, is the same choice as on the [signage page](/signage/), and it is written into the quote.

### Is a tablet on the wall a cheaper RK3568?

It is a different device. A tablet suits a screen people touch. A player board suits a screen that should just stay on. Compare them on power, battery and whether the image lets you pin the app, not on the price of the chip.

## A simple way to start

Count the screens and the sites, note Android version and whether the box is a board, a tablet or a commercial display, and name who will update the content. Then [tell us what the screens should show](/contact/). The system itself is [Panda Signage](/signage/).
