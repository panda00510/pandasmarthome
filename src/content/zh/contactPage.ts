import type { Content } from '../types'

export const contactPage: Content['contactPage'] = {
  navLabel: '联系与询价',
  metaTitle: '联系与询价｜Panda 智能',
  metaDescription:
    '咨询智能家居安装、Panda Signage 信息屏、桌面设备预购，或硬件与软件定制。',
  eyebrow: '联系',
  title: '联系我们，咨询智能家居安装',
  lead: '选一项你感兴趣的产品或服务，或者直接写下你的想法。我们可以用中文或英文回复。',
  nextTitle: '发送之后会怎样',
  next: [
    {
      title: '我们看过后回复你',
      body: '通过你留下的邮箱或电话，用中文或英文回复，实话实说哪些值得做。',
    },
    {
      title: '确认具体需求',
      body: '预购设备先确认型号和供货情况。定制项目先了解使用场景和需要实现的功能。',
    },
    {
      title: '由你决定下一步',
      body: '预购前确认价格。安装和定制项目会先给出书面范围与报价，再安排动工。',
    },
  ],
  note: '发送表单不会预约任何日期，也不代表你做了任何承诺。时间安排随书面范围一起确定。',
  otherTitle: '想问具体的某一项？',
  other: [
    {
      path: 'custom-hardware/',
      label: 'AI 硬件定制',
      body: '针对你想做的设备的简短需求单。',
    },
    {
      path: 'software/',
      label: '软件定制',
      body: '预约、库存、机器人或内部工具的简短需求单。',
    },
    {
      path: 'signage/',
      label: 'Panda Signage 信息屏',
      body: '信息屏和会议室门牌。',
    },
    {
      path: 'products/',
      label: '桌面屏幕设备',
      body: '预购设备，或询问定制功能。',
    },
  ],
}
