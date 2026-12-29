---
title: Can your meeting room equipment be controlled? How to check
heading: Can your meeting room equipment be controlled? How to check
description: Before paying for meeting room control in Singapore, check what you already own: network ports, control protocols, standby settings and passwords.
published: 2026-12-29
updated: 2026-12-29
points: A network port is a good sign, but the model also needs a control protocol that is switched on | Many displays drop off the network when they are off, so test switching on as well as switching off | One photo of each label and each back panel answers most of a supplier's questions
---
Most meeting rooms do not need new equipment to get one-tablet control. What they need is a display, a sound system and a camera that accept commands over the network. You can find out most of that yourself in about an hour, with a phone camera and the manuals, before you ask anyone for a quote.

This guide is for offices, training centres and schools in Singapore with a room that already works, but takes three remotes to start. If you are still deciding what the buttons should do, read [AV control for meeting rooms and hotels](/guides/av-control-meeting-rooms-hotels-singapore/) first.

## Which equipment matters?

Walk through what happens when a meeting starts, and write down only the things somebody has to touch:

- **The display or projector:** power, input, sometimes a blank screen.
- **The switcher,** if several sources share one screen.
- **The sound system:** volume and microphone mute.
- **The camera,** if people move it between the speaker and the table.
- **Lights, blinds and the projection screen,** if they are part of starting the room.

A laptop is a source, so it does not need to be controlled. A wireless presentation box is usually the same: the control system only has to select the input it is plugged into.

## What do you look for on each device?

Take two photos of each item: the label with the exact model number, and the back panel with its sockets. Then check three things.

1. **Is there a network port, and is a cable in it?** Many projectors have a port that nobody ever connected. Some devices use Wi-Fi instead. A cable is the safer choice for something screwed to a wall or ceiling.
2. **Does the manual describe a way to control it?** Search the PDF for "control", "PJLink", "protocol" or "command". "Network" alone may only mean that it plays content or updates itself.
3. **Is that control switched on?** It is often a menu setting, and it can be off from the factory.

The exact model number matters more than the brand. Two projectors from one maker can support different things.

## What is PJLink, and does your projector have it?

PJLink is a shared control standard for projectors and displays, published by a Japanese industry association, JBMIA. It exists so that [one controller can operate equipment from different makers](https://pjlink.jbmia.or.jp/english/). Its [introduction](https://pjlink.jbmia.or.jp/english/data/6-1_PJLink_Introduction_20220824.pdf) describes two classes:

- **Class 1** covers the basics: power, input switching, picture and sound mute, lamp hours and error state.
- **Class 2** adds more, including speaker and microphone volume, freeze, and the device reporting a change by itself.

For an ordinary meeting room, Class 1 covers the display's part of the job. Look for the PJLink name in the manual, or find your model in [JBMIA's list of registered products](https://pjlink.jbmia.or.jp/english/list.html). A model that is missing from the list may still have its own protocol, so check the manual before you rule it out.

## Why does it switch off but not on again?

This one catches many rooms. The "off" command works in the test, everybody is happy, and the next morning nothing answers. The display went to sleep and took its network connection with it.

Two makers explain it in their own manuals:

- **Epson:** on [this projector's ECO menu](https://files.support.epson.com/docid/cpd6/cpd65395/EN/Menus/Reference/menu_eco_settings.html), Standby Mode has to be set to "Communication On" before the projector can be monitored and controlled over a network while in standby.
- **Sony:** its professional displays have a [suspend state that stops network communication by default](https://pro-bravia.sony.net/setup/device-settings/disable-suspend/) when the display is off. Commands cannot switch it on again until suspend is disabled.

So test both directions, and leave the display off for a few hours in between. Keeping the network awake uses some extra standby power. Also ask the cleaners and the last person out not to switch it off at the wall, because no command can reach a display with no power.

## What about sound, cameras and lights?

**Sound.** A meeting room with a digital audio processor is usually the easy case, because processors are built to take commands. A small amplifier with one knob is often the hard one: if there is no network port and nothing in the manual, a tablet cannot turn that knob. The volume may have to be changed on the display instead, or the amplifier replaced.

**Cameras.** Look for "VISCA over IP" or another network control method in the manual. A USB webcam on top of the screen normally belongs to the computer it is plugged into.

**Lights, blinds and motorised screens.** These are often on wall switches with no data connection. They can be added through a relay or a lighting controller, but anything that touches mains wiring is work for a licensed electrician. If the room is fine without them, leave them out of the first version.

## What should you ask IT and the last installer?

- **Which network is the equipment on?** The control computer has to reach every device. If guests and displays share one network, ask IT to separate them.
- **Do devices keep the same address?** If the projector gets a new address after a power cut, the button stops working. IT can reserve one for each device.
- **Who has the passwords?** Audio processors, switchers and projectors may each have an admin login. Without it, somebody may have to reset the device and set it up again.
- **Is there a file?** An audio processor holds its own design. Ask the last installer for a copy, together with the cable drawing.

## Keep it, change it or leave it out?

- **Network port, and a protocol in the manual:** Keep it. Confirm the exact model with the supplier.
- **Network port, no control method described:** Ask the maker. Do not assume it works.
- **Only a serial port (RS-232) or a remote control:** Possible in some systems with an adapter. Get a clear yes or no in writing.
- **No connection at all:** Leave it manual, or replace that one item.

Replacing one stubborn amplifier is a very different bill from refitting the whole room. Ask for that comparison before anyone suggests starting again.

## How Panda Control fits

[Panda Control](/room-control/) works with equipment over the network. It has drivers for PJLink displays and projectors, a range of video switchers and audio processors, and VISCA cameras; the full list is on that page. If your model is not listed, send it to us and we check it before quoting. What a device can do still depends on its model and firmware, so each one is tested on site before handover.

Our indicative starting prices are S$1,200 for the first room and S$800 for each additional room on the same site. The tablet and the small on-site computer are not included; they are listed in the quote at cost. If the room also needs a booking screen outside, the meeting room package starts from S$1,500.

## Common questions

### Do I have to replace my projector to get tablet control?

Usually not. If it has a network port and supports PJLink, the basics are normally covered: power, input and mute. Check the exact model, and check that it can be switched on over the network as well as off.

### Can a tablet control equipment that only has an infrared remote?

Some control systems can copy a remote with an infrared adapter. The weak point is that the system does not hear back, so it cannot tell whether the projector really switched on. For equipment used every day, network control is the better choice.

### Does the room need internet access?

Not for Panda Control, which runs on your local network. Your video calls still need the internet, of course.

### Can I check only one room first?

Yes, and it is a good idea. Pick the room with the most complaints. If your other rooms use the same models, most of the answers carry over.

## A simple way to start

Take the photos, fill in one line per device, and mark anything you could not find. Then [send us the list](/contact/) with the number of rooms and the three things people struggle with most. If a device cannot be controlled, we will say so before you pay for anything.
