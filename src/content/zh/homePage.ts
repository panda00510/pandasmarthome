import type { Content } from '../types'

export const homePage: Content['homePage'] = {
  eyebrow: '智能家居安装 · 新加坡',
  titleLead: '新加坡智能家居安装',
  titleAccent: '与数字信息屏。',
  lead: '我们为组屋、BTO、公寓和有地住宅设计安装本地智能家居，也为办公室、学校、诊所和店铺部署 Panda Signage 信息屏。桌面屏幕设备开放预购，目前没有现货。',
  primaryCta: '预约咨询',
  secondaryCta: '了解信息屏',
  ctaNote: '中英文沟通 · 动工前书面报价',
  showcaseEyebrow: '桌面 AI 硬件系列',
  showcaseCaption: '预购 / 按需定制 · 概念示意图，非量产实拍照片',
  viewDeviceCta: '查看规格与预购',
  trust: [
    '本地主机运行，断网照常使用',
    '自由混搭品牌，不被绑定',
    '管理员账号和设备清单交到你手上',
    '信息屏部署在你自己的服务器上',
  ],
  devices: {
    eyebrow: '桌面 AI 屏幕设备',
    title: '插电即用，也支持按需定制',
    lead: '四款带外壳、屏幕与预装固件的 ESP32 桌面设备现开放预购，支持新加坡 NEA 天气、LTA 巴士、Home Assistant 联动及定制界面。',
    viewAll: '查看全部桌面与智能家居设备',
    compareCta: '对比四款设备规格',
  },
  customBand: {
    eyebrow: 'AI 硬件定制（ESP32）',
    title: '从想法到一台能用的 AI 硬件',
    lead: '支持工具调用的语音助手、ESP32-S3 摄像头视觉、离线唤醒词、AI 陪伴桌面机器人、LVGL 触控面板与传感节点——原型验证后连同固件与源码一并交付。',
    cta: '查看硬件定制能力与需求单',
    tiersLabel: '三档透明参考起步价',
  },
  systems: {
    eyebrow: '安装与信息屏',
    title: '为住宅和商用空间落地的系统',
    lead: 'Panda 智能家居面向组屋、BTO、公寓与有地住宅；Panda Signage 面向办公室和店铺；软件定制面向小生意。',
    smartHomeBadge: '01 · 智能家居安装',
    smartHomeTitle: 'Panda 智能家居',
    smartHomeLead:
      '面向新加坡 HDB、BTO、公寓与有地住宅的本地化全屋智能系统——灯光、空调、窗帘、门锁与传感器统一跑在本地主机上，无月费，还可先在 3D 样板间里亲手试效果。',
    smartHomeCta: '了解 Panda 智能家居',
    showroomCta: '体验 3D 样板间',
    signageBadge: '02 · 数字信息屏',
    softwareBadge: '03 · 配套业务软件',
  },
  faq: {
    eyebrow: '常见问题',
    title: '下单或定制前，先把关键问题说清楚',
    lead: '关于预购状态、功能定制、新币起步价、源码归属以及如何与智能家居联动。',
    guidesTitle: 'AI 硬件与本地系统指南',
    items: [
      {
        q: '四款桌面 AI 设备现在有现货吗？',
        a: '目前没有现货，均处于预购 / 即将推出状态。你可以通过 WhatsApp 告诉我们需要的型号或定制想法，确认排期与细节后再决定是否下单。',
      },
      {
        q: '可以定制界面、数据或 AI 角色吗？',
        a: '可以。屏幕排版、新加坡 NEA 天气或 LTA 巴士到站、Home Assistant / MQTT 接入、中英文语音角色与 MCP 工具调用，以及门店品牌界面都可按需定制，报价前书面确认。',
      },
      {
        q: '定制硬件完成后，固件和源码归我吗？',
        a: '归你。定制 ESP32 硬件项目交付时，样机、固件、源代码和说明文档都会交到你手上，不绑定我们的服务器。',
      },
      {
        q: '页面上的“S$XX 起”是最终成交价吗？',
        a: '不是，它是新币参考起步价。实际价格取决于屏幕尺寸、外壳、元器件与功能范围，会在动工前通过书面报价确认。',
      },
      {
        q: '这些 AI 硬件能接入 Panda 智能家居或 Home Assistant 吗？',
        a: '可以。Home Assistant 触控面板、智能像素时钟与定制 ESP32 节点都原生支持 Home Assistant、ESPHome、MQTT 或 Matter，也可直接打包进全屋智能方案。',
      },
      {
        q: '页面上的产品图和室内图是实拍吗？',
        a: '不是。设备图为概念示意图，室内图为建筑效果示意图，均已明确标注。我们不放虚假客户评价，也不拿示意图冒充实拍案例。',
      },
    ],
  },
  contact: {
    title: '说说安装或信息屏',
    lead: '智能家居安装、Panda Signage 信息屏，或预购桌面设备，留一段说明即可。我们可以用中文或英文回复。',
    projectTypeLabel: '你想了解哪类项目？',
    projectTypes: {
      home: 'Panda 智能家居方案',
      signage: 'Panda Signage 信息屏',
      preorder: '桌面 AI 屏幕设备（预购）',
      hardware: 'ESP32 AI 硬件定制',
      software: '小生意软件定制',
      other: '还没想好，请给建议',
    },
    deviceLabel: '想预购哪款设备？（选填）',
    messagePlaceholder:
      '例如：想预购语音助手或触控面板、定制一款 ESP32 语音/视觉设备，或规划全屋智能灯光与空调。',
    mailSubject: 'Panda 智能项目咨询',
  },
}
