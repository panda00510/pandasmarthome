import type { Content } from '../types'

/** /zh/ai-booking/：与 ../en/software.ts 同一批改。S$99 月费的来由写在英文文件顶部。 */
export const software: Content['software'] = {
  eyebrow: 'WhatsApp AI 客服',
  title: '在 WhatsApp 上接预约、接订单，替你回答顾客',
  lead: '顾客在平时用的 WhatsApp 对话里约时段、下订单。机器人按你自己的常见问题回答，发提醒，需要人工时把对话交给你。按月付费，我们帮你设置好，中英文都可以。',
  metaTitle: '新加坡店铺 WhatsApp AI 客服与预约｜Panda 智能',
  metaDescription: '为新加坡美容院、诊所、烘焙店和餐饮店提供 WhatsApp 预约、订单、提醒和常见问题自动回复。每月 S$99 起，帮你设置好。',
  whoTitle: '适合谁',
  audiences: ['美容美发', '诊所', '补习中心', '烘焙店', '餐饮', '家庭式小生意'],
  points: [
    {
      title: '只按你的常见问题回答',
      body: '它只回答你提供的内容：服务、价格、营业时间、地址。WhatsApp 不允许商家号码上运行通用 AI 聊天助手，它也不是那种助手。',
    },
    {
      title: '点选，不用打字',
      body: '顾客用按钮和列表选服务、选日期、选时段。打字提的问题会对照你的常见问题回答，答不了就转给你。',
    },
    {
      title: '随时可以接手',
      body: '手机上就能用的后台，看当天的预约和订单。任何一段对话都可以接过来自己回复。',
    },
  ],
  priceLabel: '参考价',
  priceFrom: '每月 {amount} 起',
  support: '一家店、一个 WhatsApp 号码。Meta 的消息费另计，由店家支付。',
  packages: [
    {
      id: 'booking',
      title: '预约',
      body: '适合美容院、诊所和补习中心。顾客选服务、选日期、选空闲时段，同一时段不会被订两次。前一天自动发提醒，顾客可以一键确认或取消。',
      priceSgd: 99,
      includes: ['选服务、日期和时段', '不会重复预约', '前一天提醒', '取消和改期'],
      cta: '咨询预约功能',
    },
    {
      id: 'orders',
      title: '订单',
      body: '适合烘焙店和食品店。顾客从你的菜单下单、选取货日，下单后收到你的 PayNow 信息。每日限量让你不会接下做不完的单。',
      priceSgd: 99,
      includes: ['菜单和购物车', '取货日', '每日限量', 'PayNow 信息'],
      cta: '咨询订单功能',
    },
  ],
  hardwareTitle: '店里也可以有一块菜单屏',
  hardwareBody: 'Panda Signage 可以把菜单、价格和营业时间显示在店里的屏幕上，在浏览器里就能更新。',
  hardwareCta: 'Panda Signage',
  processTitle: '怎么开始',
  steps: [
    { title: 'WhatsApp 聊一聊', body: '说说你卖什么、顾客现在怎么预约或下单、最常问什么。' },
    { title: '看演示', body: '你自己在 WhatsApp 上走一遍预约或下单流程。' },
    { title: '设置你的店', body: '我们录入你的服务或菜单、营业时间和常见问题，由你核对。' },
    { title: '接入你的号码', body: '通过 Meta 官方平台接入你的 WhatsApp Business 号码。' },
    { title: '正式使用', body: '顾客开始预约。你在后台看到全部记录，随时可以接手。' },
  ],
  enquire: '咨询 WhatsApp 客服',
  enquireAll: '你好 Panda 智能，我想给店里用 WhatsApp 预约。我们做的是：',
  enquireTemplate: '你好 Panda 智能，我对 WhatsApp {package}功能感兴趣。我们做的是：',
  homeTitle: 'WhatsApp AI 客服',
  homeLead: '为美容院、诊所和食品店在 WhatsApp 上接预约、接订单、发提醒、回答常见问题。每月 S$99 起，帮你设置好。',
  homeCta: '了解 WhatsApp 客服',
  brief: {
    eyebrow: '快速需求单',
    title: '点几下，说说你的店',
    lead: '你的选择会变成一条 WhatsApp 消息，演示可以直接从你店里的做法开始。',
    questions: [
      {
        id: 'need',
        label: '要它处理什么？',
        short: '处理：',
        help: '可多选。',
        multiple: true,
        options: [
          { id: 'booking', label: '预约' },
          { id: 'orders', label: '订单' },
          { id: 'faq', label: '常见问题' },
          { id: 'reminders', label: '提醒' },
        ],
      },
      {
        id: 'business',
        label: '你做哪一类生意？',
        short: '行业：',
        options: [
          { id: 'salon', label: '美容美发' },
          { id: 'clinic', label: '诊所' },
          { id: 'tuition', label: '补习中心' },
          { id: 'food', label: '烘焙或餐饮' },
          { id: 'other', label: '其他' },
        ],
      },
      {
        id: 'today',
        label: '顾客现在怎么预约或下单？',
        short: '现在：',
        options: [
          { id: 'chat', label: 'WhatsApp 消息，手动处理' },
          { id: 'phone', label: '打电话' },
          { id: 'tool', label: '用别的预约工具' },
          { id: 'walkin', label: '只接上门顾客' },
        ],
      },
      {
        id: 'timing',
        label: '想什么时候开始？',
        short: '时间：',
        options: [
          { id: 'none', label: '不急' },
          { id: 'months', label: '几个月内' },
          { id: 'date', label: '有固定日期' },
        ],
      },
    ],
    submit: '生成需求单',
    incomplete: '四个问题都选好才能生成需求单。',
    summaryTitle: '你的需求单',
    disclaimer: '这只是沟通的起点，不是报价，也不是承诺。消息里只带上面的选择，其他内容请自己补充。',
    whatsappCta: '通过 WhatsApp 发送',
    emailCta: '通过邮件发送',
    emailSubject: 'WhatsApp 客服需求单',
    message: '你好 Panda 智能，我在网站上填了 WhatsApp 客服需求单。{answers}。关于我的店，再补充几句：',
    sep: '；',
    join: '、',
  },
  finePrint: [
    '“每月 S$X 起”是以新加坡元计的参考起价，实际费用在开始前书面确认。',
    'Meta 对以模板发送的提醒收费；从 2026 年 10 月 1 日起，每个号码每月超过 1,000 条的普通回复也收费。这些费用由店家支付，不含在月费里。',
    '机器人只按你提供的信息回答，不提供医疗、法律或理财建议。',
    '本页大图是店家后台的真实截图，店名、客户和预约都是示例数据。',
  ],
  faqTitle: '开始之前',
  faq: [
    {
      q: '这是通用的 AI 聊天机器人吗？',
      a: '不是。它只按你自己的常见问题回答，并走你的预约或下单流程。WhatsApp 的商业条款不允许通用 AI 聊天助手，答不了的问题会转给你。',
    },
    {
      q: '多少钱？',
      a: '一家店、一个 WhatsApp 号码，每月 S$99 起。Meta 的消息费另计，由店家支付：包括提醒这类模板消息，以及每个号码每月 1,000 条免费额度之外的普通回复。你店里的价格在开始前书面确认。',
    },
    {
      q: '顾客要装 App 吗？',
      a: '不用。顾客照常用 WhatsApp。你在手机或电脑上用后台。',
    },
    {
      q: '可以转人工吗？',
      a: '可以。顾客可以要求找店员，你也可以在后台接过任何一段对话自己回复。',
    },
  ],
  requests: {
    title: '店家最常问的几件事',
    lead: '美容院、诊所、补习中心、烘焙店和食品店，通常从两种流程之一开始：预约或订单。两种都在同一个 WhatsApp 对话里进行，中途顺便回答常见问题。',
    contactCta: '也可以在联系页留一段简单说明',
    items: [
      {
        q: '两位顾客会订到同一个时段吗？',
        a: '不会。一位顾客在选的时候，这个时段会先被占住；保存前还会再核对一次，所以同一时段不会被订两次。',
      },
      {
        q: '能防止我接太多单吗？',
        a: '能。给每样商品设每日限量，某个取货日达到限量后就不再接单。',
      },
      {
        q: '顾客怎么付款？',
        a: '下单后顾客会收到你的 PayNow 信息，你在后台把订单标为已付款。在对话里收信用卡不在服务范围内。',
      },
      {
        q: '有新预约时我会知道吗？',
        a: '会。新预约、取消、改期、新订单，或顾客要求找店员时，你都会收到一条 WhatsApp 消息。',
      },
    ],
  },
}
