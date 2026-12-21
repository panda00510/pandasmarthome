---
title: ESP32-S3 AI companion and language-practice desk devices: what to decide first
description: What an ESP32-S3 AI companion or Chinese–English practice device is made of, which parts run on the chip and which need a model, and what to settle before a custom build.
published: 2026-12-21
updated: 2026-12-21
points: A companion or practice device is a voice pipeline plus a screen and a persona: the chip handles the wake word or push-to-talk, the display and the movement, while conversation needs a language model | Push-to-talk suits translation and speaking practice; a wake word suits a desk companion that sits within earshot | The persona, the content settings, which model provider you use and who pays for it are decisions you make before the build, not after
---
An AI companion on a desk and a Chinese–English practice device look different, but underneath they share the same parts: a microphone and speaker, a screen, a small amount of firmware, and a language model that does the talking. On a custom **ESP32-S3** build, the chip handles the hardware side, and the conversation comes from a model you choose. Most of the useful decisions are about that split and about what the device should say, not about the chip.

For the voice pipeline in general, see [what an ESP32-S3 AI voice assistant can and cannot do](/guides/esp32-ai-voice-assistant-what-it-can-do/) and [local wake word vs cloud LLM](/guides/esp32-voice-local-wake-word-vs-cloud-llm/). This guide covers what is specific to companions and practice devices.

## What these devices are made of

- **An expressive screen:** a companion character shows its mood on a display, which is much of why it feels like a character rather than a speaker.
- **A voice:** speech in, speech out, with a persona you define: its name, how it talks, what it knows.
- **Optional servo movement:** a head turn or a nod, if the shell has room for it.
- **Modes:** for example chat, story, or a quiet clock face between conversations.

Our [custom hardware page](/custom-hardware/) lists these as AI companions and desk robots: an expressive screen, a voice and optional servo movement, for a desk, a shop counter or a child's room, with the content settings you choose.

## Translation and language practice

A practice or translation device is usually simpler than a companion: no character, a small screen, and a button. The [custom hardware page](/custom-hardware/) describes it as a push-to-talk device that translates between Chinese and English, reads text aloud, or acts as a patient speaking partner.

- **Translation:** hold the button, speak in one language, hear the other.
- **Speaking practice:** the model plays a conversation partner and answers at the pace you set.
- **Read aloud:** text goes in, speech comes out.

## Push-to-talk or wake word?

- **Push-to-talk** fits translation and practice. It is clear when the device is listening, it avoids false triggers in a noisy room, and the microphone is only used while the button is held.
- **A wake word** fits a companion that sits on a desk and answers when called. The wake word runs on the chip; what you say afterwards goes to the server you configured.

## What runs where

The chip can run the wake word, simple fixed commands, the screen, the sound and the servos. Open-ended conversation, translation and a patient practice partner need a language model, which runs on a server: the provider's, or one on your own network. So a companion or practice device needs a network connection for its conversation, and the quote says which features work without one.

## Decisions to make before the build

- **Persona and content:** who the character is, how it speaks, and what it should avoid. If the device is for a child's room, say so, so the content settings are agreed at the start.
- **Who will use it:** one person at a desk, a shop counter, or a classroom shelf changes the case, the volume and the privacy expectations.
- **Model provider and cost:** we agree the provider with you. Usage is billed by the provider to your own account, so the running cost is visible and yours to control.
- **Data:** a spoken request goes to whichever server is configured. See [smart home privacy: local vs cloud](/guides/smart-home-privacy-local-vs-cloud/), and tell the people around the device that it listens when triggered.
- **Power:** a mains-powered desk unit is simplest; a handheld practice device needs a battery and sleep, which changes the design.

## Common questions

### Does the device work without the internet?

The screen, the controls and any on-chip commands can. Conversation, translation and practice need a language model, so those need a connection to your provider or to a server on your own network. The quote says which parts need it.

### Can a companion device be used in a child's room?

It can be built for one, with content settings you choose. Tell us at the start who will use it, so the persona and limits are agreed in writing before anything is built.

### Can it translate between Chinese and English?

Yes. A push-to-talk device that translates between Chinese and English is one of the builds on our custom hardware page.

### Do I pay Panda Smart for the AI model?

No. You use your own provider account, so the provider bills you directly and you can see the cost.

### Do I get the source code?

Yes. Firmware, source and documentation are handed over at the end of a custom build, so you are not tied to us for later changes.

## A simple way to start

Write down who will use the device, whether they speak to it by button or by name, and what it should and should not say. Then see [custom ESP32 AI hardware](/custom-hardware/), or [tell us the idea](/contact/) and we will say plainly whether an ESP32 can do it, with the scope and price in writing.
