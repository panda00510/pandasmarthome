---
title: Singapore desk display with NEA weather and LTA bus times on an ESP32
heading: A Singapore desk display: NEA weather, LTA bus times and Home Assistant
description: How a small ESP32 desk screen can show NEA weather and LTA bus arrivals in Singapore: which data is free, what needs a key, and when Home Assistant helps.
published: 2026-12-08
updated: 2026-12-08
points: NEA weather from data.gov.sg needs no key to read, but LTA bus arrivals need a free DataMall AccountKey | LTA bus data refreshes about every 20 seconds, so a bus card should poll gently and show "No Est. Available" when data is missing | A weather and clock screen is the simple build; bus times and your own data are easier through Home Assistant
---
A small desk screen that shows today's weather and the next bus to your stop is one of the most practical things a cheap ESP32 board can do. The data comes from Singapore government sources that are open to developers, so you do not need to scrape a website. The work is in choosing what to show, keeping the key safe and deciding where the logic runs.

## Where the data comes from

- **NEA weather:** the National Environment Agency publishes real-time weather data through data.gov.sg, including the 2-hour forecast by area and air temperature by station. As of 8 December 2026 these endpoints answered without an API key. data.gov.sg says rate limits are lower without a key (6 requests per 10 seconds) than with a free key from its dashboard (up to 30), so a desk display that checks every few minutes is far below the limit.
- **LTA bus arrivals:** the Land Transport Authority's DataMall has a Bus Arrival API. You give it a bus stop code, and optionally a service number, and it returns the estimated arrival time of the next three buses, how crowded each bus is and whether it is wheelchair accessible. LTA lists its update frequency as 20 seconds. It needs an AccountKey, which you request on the DataMall site and send in a request header.

Both sets of data are covered by the Singapore Open Data Licence. LTA's terms of service also say the key must be kept secret, and LTA may change or suspend access, so a display should cope with the data being unavailable.

## What the screen can show

- **Weather:** the 2-hour forecast for your area, as a short phrase and an icon, plus the temperature.
- **Bus arrivals:** for one bus stop, the minutes until the next bus on one to three services.
- **Crowding:** LTA suggests green for seats available, amber for standing available and red for limited standing.
- **Time and date:** from the network, so the clock never drifts.

LTA's own guidance for bus displays is worth following: round the arrival time down to whole minutes, show "Arr" when it is under a minute, and show a plain message such as "No Est. Available" when the data is missing instead of a blank or a stale number.

## Two ways to build it

1. **The device calls the data itself.** An ESP32 board fetches the forecast over Wi-Fi and draws it. This is the right shape for a weather and clock screen, because the weather needs no key. It is the idea behind our Desk Weather & Clock Display.
2. **Home Assistant fetches the data and the screen shows it.** Home Assistant holds the LTA key, polls the API, and the screen reads the result. The key never sits in the device's firmware, and the same data can drive other things, such as a reminder when your bus is a few minutes away. This is the shape of our Home Assistant Touch Panel, which comes with an NEA weather card and an LTA bus-arrival card. It needs a Home Assistant system to connect to; see [installing Home Assistant](/guides/home-assistant-installation-singapore/) and [buy or build a touch panel](/guides/home-assistant-touch-panel-buy-or-build/).

For bus times, option 2 is usually better. An LTA key put into a device's firmware can be read back by anyone who has the device, and one place to update the key is easier than many.

## What is on our site today

Our [products page](/products/) lists a Desk Weather & Clock Display from S$35 and a Home Assistant Touch Panel from S$89. Both are pre-order, not in stock, and each starting price is indicative until we confirm it with you. A bus-arrival card is part of the touch panel, not of the weather display. If you want a different layout, another stop, or your own data on the screen, that is [custom ESP32 hardware](/custom-hardware/).

## Common questions

### Do I need an API key for Singapore weather data?

For the NEA real-time weather data on data.gov.sg, we found it answered without a key on 8 December 2026, with a lower rate limit than a registered key gets. A free key from the data.gov.sg dashboard raises the limit. Rules can change, so check the current page before you build.

### Do I need a key for LTA bus arrivals?

Yes. LTA issues an AccountKey to registered DataMall users, and each request must send it in a header. Keep it out of any public code and out of the firmware of a device you give to someone else.

### How often does the bus time update?

LTA lists the Bus Arrival API as updating about every 20 seconds. A desk screen does not need to ask more often than that, and asking every 30 to 60 seconds is plenty.

### Can the screen show my own bus stop and services?

Yes. The API takes a bus stop code and an optional service number, so the screen can be set to the stop outside your home or office and the one to three services you take.

## A simple way to start

Decide first what you want to see at a glance: weather only, or weather and one bus stop. For weather only, a simple device is enough; for buses and other data, plan on Home Assistant. [Tell us what you want on the screen](/#contact) and we will say what is practical.
