---
title: Home Assistant MCP: what an AI assistant controls
heading: Home Assistant MCP: what an AI assistant controls
description: How an AI assistant controls Home Assistant devices through MCP, which tools to expose, and what leaves the house if the model is in the cloud.
published: 2026-11-29
updated: 2026-11-29
points: MCP is a way for an AI app to call tools; Home Assistant can expose device control as those tools | A cloud model sees the device names and states you expose, so that list is the privacy decision | Wall switches and local automations keep working with no internet; the chat does not, if the model is elsewhere
---
An AI assistant can control Home Assistant devices by calling tools, instead of you opening the app. The protocol those tools use is MCP, the Model Context Protocol: an open way for an AI application to reach tools and data on another system ([the specification](https://modelcontextprotocol.io/specification/2025-11-25)). The model does not live in the light switch. It asks a system that already controls the light.

## What is MCP, in this context?

MCP is the connection between the assistant and the tools you allow. Home Assistant ships an integration that makes Home Assistant the MCP server, so an AI app such as a chat assistant can read state and control devices ([Home Assistant's MCP integration](https://www.home-assistant.io/integrations/mcp_server/)). The same documentation describes a second integration that faces the other way: Home Assistant's own conversation agent calling tools on some other service. This guide is about an assistant controlling the home, which is the first of those two.

We have also built an MCP integration that calls the [Home Assistant REST API](https://contributors.home-assistant.io/core/internals/rest-api/). That API expects a token on each call. In our bridge the token stays with the service that runs the bridge. It is the path we use when the assistant is a device we build, or a model we host. A project uses Home Assistant's own MCP server, this bridge, or both. The scope says which.

## What can the assistant control, and what should it not?

Home Assistant groups the tools. Its documentation describes two built-in sets:

- **Device control:** reads and controls the entities you have exposed to voice assistants. This is the set a household assistant should have.
- **Home Assistant:** can read entities, logs and history, and can manage the system, including actions an administrator can perform. Home Assistant's docs say this set is for administrators.

The same page says that, unless you change the settings, the main URL can expose every tool set, and that exposing the administrator set requires an administrator account. For a home, change that. Give the assistant device control of the entities you have named, and leave the administrator tools off.

A lock, a garage door or an alarm belongs on that list only when you have decided the assistant may operate it, and you know where the conversation is processed. Leaving it off is the default we start from.

## Where does the conversation go?

The assistant sends the request, and the tool's reply, to whichever model is configured. If that model is a cloud service, the text of the request and the device names and states you exposed are processed there. Home Assistant's MCP docs say the same thing from the network side: if the AI app runs in the cloud, your Home Assistant has to be reachable from the internet, and they point you at their remote-access options rather than an open port.

If the model runs on a computer you control, on your own network, that round trip stays there. Pick the model on purpose. The questions to ask about where data goes, including for a household in Singapore, are in [smart home privacy](/guides/smart-home-privacy-local-vs-cloud/).

This is also why a cloud assistant is a poor place to dump every entity in the house. The exposed list is the list the model can see.

## How is this different from a voice device?

A small voice device listens for a wake word, records the question and plays the answer. The thinking usually happens on a server. What that device can and cannot do is in [what an ESP32-S3 AI voice assistant can and cannot do](/guides/esp32-ai-voice-assistant-what-it-can-do/). MCP is the step after the words exist: the assistant calls a tool, and the tool calls Home Assistant.

The two fit together. They are not the same purchase. A voice device with no tool call can chat and cannot switch a light. A tool call with no microphone is a chat window. We build the voice side as [custom hardware](/custom-hardware/) when the device itself is part of the job.

Google Home, Apple Home and Alexa are that company's voice service. MCP is how a model you choose calls tools on a Home Assistant you run. The platform comparison is in [local control versus Google, Apple and SmartThings](/guides/local-smart-home-vs-google-apple-smartthings/).

## What should you decide before you turn it on?

Five decisions, in the scope, before any assistant is connected:

1. **Which model,** and whether it runs on your network or at a provider.
2. **Which entities** are exposed. Start from the ones you would put on a voice assistant. Leave locks off until you mean it.
3. **Administrator tools stay off** for a household assistant.
4. **Who is told** that a request may leave the house, including guests, staff or a domestic helper, if they will be in earshot of a microphone.
5. **What must keep working with no internet.** Wall switches and local automations do. The chat does not, if the model is in the cloud. See [what works without internet](/guides/smart-home-without-internet/).

The controller those tools call is a normal Home Assistant install. What the install includes is in [Home Assistant installation in Singapore](/guides/home-assistant-installation-singapore/).

## Common questions

### Does the assistant work when the internet is down?

Only if the model it uses is running on your network. Lights controlled locally still work from the wall and from Home Assistant automations either way. A cloud chat pauses until the connection returns.

### Can it unlock the door?

Only if that lock is one of the entities you exposed, and the assistant is allowed to call it. We start with it unexposed. Putting a lock, or any other safety device, on the list is a decision in the scope, with a clear note about where the model runs.

### Is this Home Assistant's built-in assistant?

Home Assistant has its own conversation tools, and it has the MCP server described above. Our bridge is an integration we built that calls the Home Assistant API, for an assistant we host or a device we build. The scope names which one the project uses.

### Will this replace the wall switches?

No. An assistant is an extra way in. Switches keep working when the model, the network or the microphone does not. How those everyday controls are designed is in [controls for the whole household](/solutions/home-control/).

## A simple way to start

Write down the few actions the assistant should be allowed to take, and where you want the model to run. Then [tell us what it should control](/contact/). If the thing you need is the device that listens, start from [custom hardware](/custom-hardware/) and say that it has to call Home Assistant.
