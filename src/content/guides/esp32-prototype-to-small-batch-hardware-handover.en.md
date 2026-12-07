---
title: Custom ESP32 hardware: prototype to small batch
description: What changes when moving a custom ESP32 AI device from one working prototype to 2–10 finished units — enclosures, power, firmware updates, and handover.
published: 2026-12-07
updated: 2026-12-07
points: One working board on a desk is only half the job; enclosures, power, and reset paths decide whether 2–10 units survive daily use | Small batches (2–10 units) usually use off-the-shelf or 3D-printed enclosures rather than costly injection moulds | Before paying for a build, confirm in writing that working units, firmware, source code, and wiring notes are handed over to you
---
Getting one ESP32 board to work on an engineer's bench is very different from putting **2 to 10 finished units** into a real office, shop, or home where nobody wants to touch a USB cable or re-flash code. The leap from prototype to small batch is mostly about four unglamorous details: the enclosure, the power supply, how the device recovers when Wi-Fi changes, and what documentation gets handed over to you.

If you are still deciding whether to build at all, start with [custom ESP32 device or off-the-shelf](/guides/custom-esp32-device-or-off-the-shelf/). If you already know you need a tailored device, this checklist covers what to settle before parts are ordered.

## 1. Freeze the hardware list before duplicating

On a single prototype, swapping a sensor or changing a pin is quick. Across five or ten units, one late board revision multiplies the soldering, enclosure cutouts, and firmware differences.

- **Pick readily available modules:** Standard ESP32-S3 or ESP32-P4 modules and well-documented displays or sensors are easier to replace a year later than one-off breakout boards. See [ESP32-S3 vs ESP32-P4 for custom AI hardware](/guides/esp32-s3-vs-esp32-p4-custom-hardware/).
- **Keep every unit on the same pinout:** One firmware image should run across every unit in the batch, with only per-device settings (such as room name, API endpoint, or Wi-Fi credentials) differing.
- **Test the weak link first:** Audio pickup in a noisy room, screen glare under office lights, or radar placement near metal should be verified on unit #1 before building units #2 to #10.

## 2. Enclosure choices for 1 to 10 units

Injection moulding only makes sense at much higher volumes. For one-off builds and small batches of 2–10 units, three practical paths work well:

- **Off-the-shelf enclosures or ready-made shells:** Using a commercial 86-type wall box, DIN-rail case, or pre-built ESP32 screen housing saves weeks of mechanical iteration and gives a cleaner finish.
- **3D-printed enclosures:** Practical for desk stands, custom sensor brackets, or odd mounting angles where no standard box fits. Check heat dissipation, button tolerances, and UV or heat resistance if the unit sits near a sunny window in Singapore.
- **Service access:** Leave a clean way to reach the USB-C port, reset button, or mounting screws without prying the case apart.

## 3. Power, cabling, and real-room conditions

Bench prototypes usually run off a laptop USB port. Installed devices live in real rooms.

- **USB-C vs DC terminal vs PoE:** Decide early whether the unit plugs into a 5V USB-C adapter, wires to a 7–36V DC supply inside a cabinet, or runs over PoE Ethernet.
- **Mains voltage boundaries:** Any hardwired mains work in Singapore belongs to a licensed electrical worker under EMA rules. Low-voltage devices should stay cleanly separated from mains wiring unless built into a certified enclosure and installed properly.
- **Battery expectations:** Wi-Fi and backlit screens drain small batteries quickly. If a device must run unplugged, plan deep sleep, an E-Ink screen, or a realistic charging routine from day one.

## 4. Firmware setup, updates, and recovery

A good small-batch device should still be manageable months after handover without calling the original builder for every small change.

- **Wi-Fi and credential changes:** Agree on how a user updates Wi-Fi passwords, API keys, or Home Assistant addresses (for example via a local captive portal, configuration file, or ESPHome dashboard).
- **Over-the-air (OTA) updates:** Make sure firmware updates can be pushed over the network rather than unscrewing every unit from the wall.
- **Fail-safe behaviour:** Decide what happens when the internet or AI server is unreachable — does a relay stay controllable by a physical button, and does a screen show a clear offline status instead of freezing?

## 5. What should be in your handover pack

On our [custom AI hardware](/custom-hardware/) builds, the goal is that you own what you paid for with no vendor lock-in. Before work starts, put the handover list in writing:

- **Working hardware units:** Tested against the agreed feature list.
- **Firmware binaries and full source code:** Including the exact build instructions, library versions, or ESPHome YAML needed to rebuild it later.
- **Wiring diagram and bill of materials:** Exact board revisions, pin assignments, and sensor models so a replacement part can be sourced if one unit is ever damaged.
- **Enclosure files (when custom):** CAD or 3D-print files if a custom case or bracket was designed for the project.
- **Setup and recovery notes:** How to change Wi-Fi, re-flash via USB-C, and update endpoints.

## Common questions

### How many units count as a small batch?

For our custom hardware scope, we work on single prototypes (1 unit) and small batches of 2–10 units. Larger mass-production runs require factory DFM, compliance testing, and tooling beyond a studio prototype scope.

### Do I keep the firmware and source code after delivery?

Yes. On a custom ESP32 build with us, the working device, firmware, source code, and documentation are handed over to you so you are not locked into our server or ongoing support.

### Should I start with 1 prototype or order all 5–10 units at once?

Start with 1 working prototype whenever the enclosure, microphone pickup, screen readability, or integration behaviour has any unknowns. Once unit #1 passes real-room testing, replicating the rest of the batch is much safer and avoids redoing every unit.

### Can a custom small batch integrate with Home Assistant or our own API?

Yes. ESP32 devices can talk directly to Home Assistant over ESPHome or MQTT, call custom REST/WebSocket APIs, or connect through MCP tools where an AI assistant is involved. See [Home Assistant MCP for AI assistants](/guides/home-assistant-mcp-ai-assistant/).

## A simple way to start

Write down what the device needs to do, how many units you have in mind (1, or 2–10), how it will be powered, and what system it talks to. You can fill in the short brief on [custom ESP32 AI hardware](/custom-hardware/), compare our ready-made [desk AI devices](/products/), or [send us your project brief](/contact/) for a written feasibility check and quote before any parts are ordered.
