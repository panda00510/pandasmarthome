---
title: Local wake word vs cloud LLM on ESP32 voice
description: How an ESP32-S3 voice device splits offline wake words, fixed commands, and cloud or local LLMs — and what that means for latency, privacy, and cost.
published: 2026-12-07
updated: 2026-12-07
points: On-device wake-word detection keeps audio inside the ESP32-S3 until you speak the trigger phrase or press a button | Fixed commands can run completely offline with ESP-SR MultiNet, while open-ended answers require a local or cloud server | Most perceived delay comes from speech-to-text, LLM first-token time, and text-to-speech streaming rather than the chip itself
---
An ESP32-S3 voice device does not stream your room audio to the internet all day. In a well-built design, **wake-word detection runs locally on the chip**, and audio only leaves the device after you say the trigger phrase or press a physical push-to-talk button. From there, you choose between three architectures depending on how much natural conversation you need versus speed, privacy, and running cost.

For a broader introduction to what an ESP32 voice gadget can and cannot replace, see [what an ESP32-S3 AI voice assistant can and cannot do](/guides/esp32-ai-voice-assistant-what-it-can-do/). This guide focuses on where each stage of the voice pipeline runs.

## Three voice architectures on ESP32-S3

Every ESP32-S3 voice build starts with the same on-device Audio Front-End (AFE) for noise suppression, acoustic echo cancellation, and voice activity detection. What happens next splits into three clear tiers:

- **1. Fully offline fixed commands (ESP-SR WakeNet + MultiNet):** Both the wake word (WakeNet) and a predefined list of spoken commands (MultiNet) run directly on the ESP32-S3. There is no internet dependency and no server bill, making it well suited to deterministic actions like toggling a relay, switching a scene, or controlling a local device in English or Chinese.
- **2. Local wake word + local LAN server:** The ESP32-S3 handles the wake word, microphone, and speaker, then sends audio over Wi-Fi to a computer on your own home or office network running speech-to-text, a local language model, and text-to-speech. Audio stays on your premises and keeps working when the internet drops, at the cost of maintaining a capable local machine.
- **3. Local wake word + cloud AI service:** After the on-device wake word triggers, audio streams to a cloud API for speech recognition, natural conversation or tool calling, and speech synthesis. This gives the broadest language fluency and reasoning without buying a local GPU, while requiring an internet connection and an ongoing API account.

## Where latency actually comes from

When a voice assistant feels sluggish, people often blame the small ESP32 chip. In practice, on-device wake-word detection responds almost immediately; the pause you hear comes from four downstream stages:

- **End-of-speech detection:** Waiting long enough after you stop talking so the system does not cut you off mid-sentence.
- **Speech-to-text (STT):** Uploading the clip and transcribing it (especially with mixed English and Chinese or background fan/aircon noise).
- **Language model first token:** Larger reasoning models take longer to start replying than compact models, and tool calls into Home Assistant add an extra round trip. See [controlling Home Assistant with an AI assistant via MCP](/guides/home-assistant-mcp-ai-assistant/).
- **Text-to-speech (TTS) buffering:** Streaming audio sentence by sentence feels much quicker than waiting for the entire paragraph to finish before the speaker starts playing.

## Privacy boundary: what leaves the room

Before the wake word fires (or while a push-to-talk button is not pressed), microphone audio is processed in short buffers in the chip's memory and discarded. Once triggered, **the recorded request goes to whichever server is configured**.

- If strict data residency matters — for a family living room, clinic counter, or private office — keep command recognition offline or point the device at a local server on your own LAN.
- If you choose a cloud AI provider, read its audio retention policy, keep a visible LED or on-screen listening indicator, and inform household members, staff, or visitors. See [smart home privacy: local vs cloud](/guides/smart-home-privacy-local-vs-cloud/).

## Running cost and long-term maintenance

- **Offline fixed commands:** Zero API cost after delivery, and nothing breaks when a cloud vendor changes models or pricing.
- **Local LAN server:** Upfront server hardware and electricity, plus periodic software updates on the host computer.
- **Cloud LLM and voice API:** Low upfront setup, paired with metered usage charges from the AI provider you pick and occasional API updates over time.

When choosing hardware for a voice project that also needs a larger screen or camera, check [ESP32-S3 vs ESP32-P4 for custom AI hardware](/guides/esp32-s3-vs-esp32-p4-custom-hardware/).

## Common questions

### Is the ESP32-S3 listening and uploading audio 24/7?

No, not when built with an on-device wake word or push-to-talk button. The microphone listens locally in memory for the wake phrase and only opens a network stream after it triggers.

### Can an ESP32-S3 understand natural free-form questions completely offline?

Not on the chip alone. Completely offline on the ESP32-S3 means predefined command phrases (via MultiNet). Free-form conversation requires sending the request to either a local server on your network or a cloud LLM.

### Can one device mix offline commands with a cloud AI assistant?

Yes, depending on memory and firmware design, a device can trigger fast local actions or physical buttons directly while reserving cloud calls for open-ended questions. We confirm what fits within PSRAM and flash limits before quoting.

### Do I need to pay Panda Smart a monthly fee for voice processing?

No. On our custom hardware builds and desk devices, you connect your own local server or your own AI provider account, and the firmware is handed over without locking you into a Panda Smart subscription.

## A simple way to start

Decide whether you need short fixed commands (offline), open-ended conversation on your own network (local server), or cloud AI fluency, and whether push-to-talk or hands-free wake word fits the room. Explore our [custom ESP32 AI hardware](/custom-hardware/) and [desk AI devices](/products/), or [tell us what your voice device should do](/contact/) for a written feasibility check before anything is built.
