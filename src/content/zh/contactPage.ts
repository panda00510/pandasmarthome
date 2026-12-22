import type { Content } from '../types'

export const contactPage: Content['contactPage'] = {
  navLabel: '联系与询价',
  metaTitle: '联系与询价｜Panda 智能',
  metaDescription:
    '咨询 Panda Control 会议室中控、Panda Signage 信息屏、WhatsApp AI 客服或智能家居安装。',
  eyebrow: '联系',
  title: '联系我们，说说你的会议室、信息屏或店铺',
  lead: '选一项你感兴趣的产品或服务，或者直接写下你的想法。我们可以用中文或英文回复。',
  nextTitle: '发送之后会怎样',
  next: [
    {
      title: '我们看过后回复你',
      body: '通过你留下的邮箱或电话，用中文或英文回复，实话实说哪些值得做。',
    },
    {
      title: '确认具体需求',
      body: '会议室项目先要设备清单；WhatsApp 客服先给你看演示；住宅项目先了解你想控制什么。',
    },
    {
      title: '由你决定下一步',
      body: '任何工作开始前，先书面确认范围和价格。',
    },
  ],
  note: '发送表单不会预约任何日期，也不代表你做了任何承诺。时间安排随书面范围一起确定。',
  otherTitle: '想问具体的某一项？',
  other: [
    {
      path: 'room-control/',
      label: 'Panda Control 会议室中控',
      body: '会议室中控，以及带门牌的会议室方案。',
    },
    {
      path: 'ai-booking/',
      label: 'WhatsApp AI 客服',
      body: '简单说说你的店，我们演示 WhatsApp 预约或下单。',
    },
    {
      path: 'signage/',
      label: 'Panda Signage 信息屏',
      body: '信息屏和会议室门牌。',
    },
    {
      path: 'smart-home/',
      label: 'Panda 智能家居',
      body: '为组屋、BTO、公寓和有地住宅安装智能家居。',
    },
  ],
}
