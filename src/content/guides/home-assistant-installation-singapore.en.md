---
title: Home Assistant installation in Singapore
heading: Home Assistant installation in Singapore
description: What a Home Assistant installation in a Singapore home includes, which controls stay on your network, and which devices still need the internet.
published: 2026-11-29
updated: 2026-11-30
points: Home Assistant is open-source software on a computer in your home; the installation is that computer, the devices, the automations and a handover | Local control means those automations keep running on your network when the internet drops; remote access is a separate choice | The handover includes the administrator login, so the system is not locked to our account
---
A Home Assistant installation in Singapore is a small computer in the home, running Home Assistant, with the lights, aircon, curtains and sensors you actually want joined to it, and a handover so the household holds the administrator login. Home Assistant describes itself as open-source home automation that puts local control and privacy first ([the project](https://github.com/home-assistant/core)). The software is the same in an HDB flat and a landed house. What changes is the wiring, the aircon and the network.

## What does the installation include?

The computer Home Assistant runs on, the devices paired to it, dashboards and automations for daily use, and the documents that let someone else look after it later. Home Assistant publishes several ways to install it, including a dedicated appliance image ([installation](https://www.home-assistant.io/installation/)). We choose the one that is practical to maintain in that home, and we write down where it sits, how it is powered and how it is backed up.

A wall switch that already controls its own light keeps doing that by hand. The app is an extra way to reach it, not the only way. That is the same rule as on our [smart home overview](/smart-home/).

## What does local control mean on a normal day?

Automations run on the computer in the home. Lights, switches and sensors that are controlled locally still respond on your home network when the internet connection drops. [Home Assistant's installation guide](https://www.home-assistant.io/installation/) is about running that system yourself, in the house, rather than as a login to someone else's cloud.

Remote access, from the office or from overseas, is a separate decision. It can be Home Assistant's own remote service or another method. Either way it is chosen on purpose, because opening the home to the internet has a cost. What still works with no connection at all is in [what works without internet](/guides/smart-home-without-internet/).

## What stays in the house, and what can leave?

Local control is not a promise that every packet stays at home. It is a promise you can check, device by device.

- **On the controller:** automations, dashboards, and the state of devices that talk to Home Assistant on your network.
- **Leaves only if you turn it on:** remote access, and any voice or AI assistant that uses a cloud model. An assistant that calls your devices is covered in [Home Assistant and MCP](/guides/home-assistant-mcp-ai-assistant/).
- **Still the maker's cloud:** a device that has no local control. Home Assistant cannot invent a local API the maker does not offer. We check this before a device goes on the list.
- **Cameras and microphones:** images and sound need a deliberate decision about where recordings go, and who is told. The questions, and what Singapore's PDPA generally covers, are in [smart home privacy](/guides/smart-home-privacy-local-vs-cloud/).

The useful test at the end of an install is to unplug the wide-area connection and see which buttons still work. Ask for that check before handover, and for a note of which ones paused.

## What do you hold after handover?

You hold the administrator login, a written list of what was installed, and the notes for how the controller is backed up. There is no layer that only we can sign in to. The steps from the first conversation to that handover are [how a project runs](/how-it-works/). Looking after the controller after that — backups, updates, and what to do if the hardware fails — is [its own guide](/guides/home-assistant-controller-backups-updates/).

The Home Assistant software has no subscription fee for running automations in your home. Optional remote access you choose to keep, and any support arrangement with us, are stated separately. We do not publish a package price for an installation. The figure you pay is in the quote after the home has been looked at.

## What is different in a Singapore home?

The controller software is not what is different. The rooms are.

- **Older switch boxes** often have no neutral wire. Which circuits can take a smart switch, and which should stay as they are, is in [no-neutral smart switches](/guides/no-neutral-smart-switches/).
- **Split aircons** are often controlled by infrared, or by the maker's module where one exists and it can be reached locally. The trade-offs are in [smart aircon control](/guides/smart-aircon-control/).
- **Wi-Fi** in a concrete flat drops off down a corridor. Coverage for the controller and for Wi-Fi devices is in [Wi-Fi for a smart home](/guides/wifi-for-smart-home/). A landed house with several floors needs a plan of its own: [multi-floor network](/guides/landed-home-network-multi-floor/).
- **Renovation** is the cheap moment to put cable and power where the panels will go. What to arrange before the walls close is in [preparing for renovation](/guides/renovation-smart-home-prep/).

Comparing Home Assistant with Google Home, Apple Home and SmartThings, on where each one runs, is [how to choose a platform](/guides/local-smart-home-vs-google-apple-smartthings/). Many homes keep a voice assistant on top. The daily controls stay on the local controller.

## Who looks after it later?

You can. The administrator login and the backups are yours. You can also ask us to keep an eye on updates. That arrangement is written down. It is not required for the lights to keep working.

A system nobody in the household can explain will be switched off at the wall within a month. Part of the install is a dashboard the people who live there will actually touch, which is the point of [controls for the whole household](/solutions/home-control/).

## Common questions

### Does the home stop working when the internet is down?

Locally controlled lights, switches, sensors and automations keep running on the home network. Remote access, and any device that only talks to its maker's cloud, pause until the connection returns. We show you which is which before handover.

### Can we still use Apple Home, Google Home or Alexa?

Where the devices support it, yes, alongside the local controller. We say which actions depend on that company's service before you rely on them. The comparison is in [choosing a platform](/guides/local-smart-home-vs-google-apple-smartthings/).

### Is there a monthly fee?

Not for Home Assistant itself, running in your home. A remote-access subscription you choose, or a support arrangement with us, is quoted on its own. There is no fee standing between you and a light switch on the wall.

### Do you publish a price per room?

No. Two homes with the same number of rooms can need different wiring, different aircon control and a different network. The price is in the written quote after a look at the home. [How a project runs](/how-it-works/) is the order of that conversation.

## A simple way to start

Locks, doorbells, cameras and neutral wires during a renovation are collected in [smart home security and renovation questions](/guides/smart-home-security-renovation-faq-singapore/).

Write down what must still work when the internet is down, which devices you already own, and who in the household will not use an app. Then [tell us about the home](/contact/). The service this sits under is [smart home installation](/smart-home/).
