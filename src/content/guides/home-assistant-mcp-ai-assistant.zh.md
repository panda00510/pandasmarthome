---
title: Home Assistant MCP：AI 助手能控制什么
heading: Home Assistant MCP：AI 助手能控制什么
description: AI 助手如何通过 MCP 控制 Home Assistant 里的设备、该开放哪些工具，以及模型在云端时什么会离开你家。
published: 2026-11-29
updated: 2026-11-29
points: MCP 是 AI 应用调用工具的一种方式；Home Assistant 可以把设备控制作为这些工具开放出来 | 云端模型能看到你开放的设备名和状态，所以这份清单就是隐私上的决定 | 开关和本地自动化断网仍可用；模型若在别处，对话本身会停
---
AI 助手可以调用工具来控制 Home Assistant 里的设备，而不必由你打开 App。这些工具用的协议是 MCP，也就是 Model Context Protocol：一种开放的方式，让 AI 应用去使用另一套系统上的工具和数据（[协议规范](https://modelcontextprotocol.io/specification/2025-11-25)）。模型不在开关里。它是在问一套已经能控制这盏灯的系统。

## 在这里，MCP 是什么？

MCP 是助手和你允许的那些工具之间的连接。Home Assistant 自带一个集成，让 Home Assistant 成为 MCP 服务器，于是聊天助手这类 AI 应用可以读取状态、控制设备（[Home Assistant 的 MCP 集成](https://www.home-assistant.io/integrations/mcp_server/)）。同一份文档还写了方向相反的另一个集成：Home Assistant 自己的对话代理去调用别的服务上的工具。这篇讲的是助手来控制家，也就是这两种里的前一种。

我们也做过一个 MCP 集成，它调用的是 [Home Assistant 的 REST API](https://contributors.home-assistant.io/core/internals/rest-api/)。这个 API 每次调用都要带一个令牌。在我们的桥接里，令牌留在运行桥接的那一侧。助手是我们做的设备，或模型由我们托管时，走的是这条路。一个项目可以用 Home Assistant 自带的 MCP 服务器、用这个桥接，或两者都用。范围里会写明是哪一种。

## 助手能控制什么，不该控制什么？

Home Assistant 把工具分组。文档里写了两组内置的：

- **设备控制:** 读取并控制你已经向语音助手开放的实体。家里的助手应该拿的是这一组。
- **Home Assistant:** 可以读取实体、日志和历史，也可以管理系统，包括管理员能做的操作。文档写明这一组给管理员用。

同一页还写了：如果你不改设置，主地址可以开放每一组工具；开放管理员那一组则需要管理员账号。家里使用时要改掉这一点。只给助手那些你点过名的设备控制，管理员工具保持关闭。

门锁、车库门或警报，只有在你决定助手可以操作它，并且你知道对话在哪里处理时，才放进这份清单。我们的起点是先不放。

## 对话去了哪里？

助手会把请求和工具的回复，发给当前配置的那个模型。模型若是云端服务，请求的文字，以及你开放出去的设备名和状态，就在那里被处理。Home Assistant 的 MCP 文档从网络一侧说了同一件事：AI 应用若跑在云端，你的 Home Assistant 必须能从互联网访问到，他们指的是自己的远程访问方式，而不是把端口直接敞着。

模型若跑在你自己控制的电脑上、在你自己的网络里，这一来一回就留在那里。模型要有意识地选。数据去哪里、新加坡的家庭该问什么，写在[智能家居隐私](/zh/guides/smart-home-privacy-local-vs-cloud/)。

也因此，不该把家里每一个实体都丢给云端助手。开放出去的那份清单，就是模型能看见的清单。

## 这和一台语音设备有什么不同？

小的语音设备负责听唤醒词、录下问题、把回答播出来。思考通常在服务器上。它能做什么、不能做什么，写在 [ESP32-S3 AI 语音助手能做什么、不能做什么](/zh/guides/esp32-ai-voice-assistant-what-it-can-do/)。MCP 是话已经变成文字之后的那一步：助手调用工具，工具再去叫 Home Assistant。

两者可以接在一起。它们不是同一次购买。没有工具调用的语音设备可以聊天，不能开灯。没有麦克风的工具调用，就是一个聊天窗口。设备本身也在范围内时，语音这一侧我们按[硬件定制](/zh/custom-hardware/)来做。

Google Home、Apple Home 和 Alexa 是那家公司的语音服务。MCP 是你选定的模型，去调用你自己运行的 Home Assistant 上的工具。平台比较在[本地控制和 Google、Apple、SmartThings 怎么选](/zh/guides/local-smart-home-vs-google-apple-smartthings/)。

## 接上之前要决定什么？

助手接上之前，范围里先定这五件：

1. **用哪个模型，**以及它跑在你的网络上，还是在服务商那里。
2. **开放哪些实体。**从你愿意放进语音助手的那些开始。门锁先留在外面，直到你确实要它。
3. **家里的助手不要开放管理员工具。**
4. **告诉谁**请求可能会离开家。如果客人、员工或家里的帮佣会在麦克风听得到的地方，也包括他们。
5. **断网时必须还能用的是什么。**墙上的开关和本地自动化可以。模型若在云端，对话本身不行。见[断网时还能用什么](/zh/guides/smart-home-without-internet/)。

这些工具去调用的主机，就是一次普通的 Home Assistant 安装。安装包含什么，写在[新加坡 Home Assistant 安装](/zh/guides/home-assistant-installation-singapore/)。

## 常见问题

### 断网时助手还能用吗？

只有它用的模型跑在你自己的网络上才可以。本地控制的灯，从墙上和从 Home Assistant 的自动化，两种情况下都还能用。云端对话会停到网络恢复。

### 它能开锁吗？

只有这把锁在你开放的实体里，并且助手被允许去调用它。我们的起点是不开放。把锁或其他安全设备放进清单，是范围里的一项决定，并写明模型跑在哪里。

### 这是 Home Assistant 自带的助手吗？

Home Assistant 有自己的对话工具，也有上面说的 MCP 服务器。我们的桥接是我们做的一个集成，调用 Home Assistant 的 API，用于我们托管的助手或我们做的设备。项目用哪一种，写在范围里。

### 这会取代墙上的开关吗？

不会。助手是多出来的一种方式。模型、网络或麦克风不可用时，开关仍然有效。这些日常控制怎么设计，写在[全家人都能用的控制](/zh/solutions/home-control/)。

## 可以从这里开始

写下助手被允许做的那几件事，以及你希望模型跑在哪里。然后[告诉我们它该控制什么](/zh/contact/)。如果你要的是那台负责听的设备，从[硬件定制](/zh/custom-hardware/)开始，并说明它要能调用 Home Assistant。
