---
title: Too Many Smart Home Apps? How to Combine Them
heading: Too many smart home apps: how to bring devices into one system
description: Lights in one app, aircon in another? How to list what you own, see which devices can join one system, which stay in their own app, and what order to move them.
published: 2026-12-28
updated: 2026-12-28
points: List every device and its app before you buy a hub or reset anything | Some devices connect inside your home, some only through the maker's cloud, and some not at all | Move one room first, and keep the maker's apps for updates and special settings
---
Most homes do not plan to have six smart home apps. The lights came with one, the aircon controller with another, and the door lock with a third. Each works alone, but "good night" means opening all of them. You can usually bring most of those devices into one system without replacing them. A few will have to stay where they are.

This guide is for homes that already have devices from several brands. If you are starting from nothing, read [how to choose a smart home platform](/guides/local-smart-home-vs-google-apple-smartthings/) first.

## What "one system" really means

It means one place for daily control and for automations that cross brands, such as the door lock switching on a light from another maker. It does not mean deleting every other app. You will still need some of them for firmware updates, calibration and unusual settings.

The rest of this guide uses Home Assistant as the example, because it is the open platform we work with. It runs on a small controller in your home.

## Step 1: List what you have

Walk through each room and write down, for every device:

- the brand and model number;
- the app it uses, and whose account it is under;
- how it connects: Wi-Fi, Bluetooth, or a hub plugged into the router;
- whether the box or label shows the Matter or Apple Home logo;
- what you actually use it for.

The account matters more than people expect. If the lights are registered to a former tenant or a contractor, sort that out before anything else.

Cross out what nobody uses. There is no point in moving a gadget you were going to throw away.

## Step 2: Sort devices into four groups

Look up each brand in the [Home Assistant integrations list](https://www.home-assistant.io/integrations/). It lets you filter by local or cloud connection.

**Connects inside your home.** The controller talks to the device or its hub over your own network. For example, a [Philips Hue bridge](https://www.home-assistant.io/integrations/hue/) brings in the lights and sensors connected to it. These are the best ones to move first.

**Works with Matter.** A Matter device can be shared, so it can stay in Apple Home or Google Home and [join Home Assistant as well](https://www.home-assistant.io/integrations/matter/). You do not have to choose. Our guide to [Matter](/guides/what-is-matter/) explains the standard.

**Connects through the maker's cloud.** You can control it from the one system, but the command goes out over the internet and back. The [Tuya integration](https://www.home-assistant.io/integrations/tuya/), which covers devices in the Smart Life app, communicates only with the Tuya cloud. If your internet is down, so is that control.

**Cannot join.** The maker offers no connection, or leaves out your type of device. The same Tuya page says locks are not supported. Keep these in their own app, and decide when they wear out whether to replace them with something that can join.

Check the exact model, not just the brand. One maker can have devices in all four groups.

## Step 3: Decide what should not depend on the internet

Lights, switches and aircon are used many times a day, so they are the ones to have in the local group. A robot vacuum or a washing machine alert can go through a cloud without much harm.

If an everyday device turns out to be cloud-only, you do not have to replace it at once. Keep its wall switch or remote working, and put it on the list for later. See [what still works without internet](/guides/smart-home-without-internet/).

## Step 4: Move one room at a time

1. **Write down the automations you have now.** Schedules and scenes stay behind in the old apps, and you will need to build them again.
2. **Start with one room,** and with devices from the local group.
3. **Do not reset a device until you have read its instructions.** Resetting usually removes it from its current app. A Matter device can be shared from the app it is already in, so it does not need one.
4. **Check older Apple HomeKit devices.** They can be [paired to only one controller at a time](https://www.home-assistant.io/integrations/homekit_controller/), so they must leave the Apple Home app before they can join another system.
5. **Turn off the old schedule once the new one works.** If both run, the lights go on and off for no reason anyone can find.
6. **Live with it for a week or two,** then do the next room.

Give devices clear names as you go. "Bedroom 2 ceiling light" will still make sense next year, and "Smart Bulb 7" will not.

## Which apps to keep

- **Apps for devices that cannot join.**
- **Apps that deliver updates.** Put them in a folder and open them now and then.
- **The app of any hub you still use,** because new bulbs or sensors are often added there first.
- **Apple Home or Google Home, if the family likes it.** It can work alongside the main system where the devices support it.

Keep the accounts as well. Deleting an account may stop a cloud-connected device from working.

## Common questions

### Do I need to replace my existing hubs?

Not always. A hub that connects over your home network can stay, and the main system talks to it. Replace one only if it causes trouble or its maker has stopped supporting it.

### Will everything work without the internet afterwards?

No. Devices that connect inside your home can keep working. Those that rely on the maker's cloud still need the internet, whichever app you use to control them.

### Can the family keep using the apps they know?

Usually. Most brand apps go on working after a device joins the main system. Older HomeKit devices are the main exception, because they accept only one controller.

### Can I do this myself?

Yes, if you enjoy it and have time to maintain it. The harder parts are devices that will not join, and updates that change something later. Our page on [Home Assistant installation in Singapore](/guides/home-assistant-installation-singapore/) explains what an installer does.

## A simple way to start

Make the list from step 1 for one room, with brands and model numbers, and mark the device that annoys you most. [Send it to us](/contact/) and we will tell you which devices can join one system, which only work through a cloud, and which are better left alone. Please do not send passwords or door codes.
