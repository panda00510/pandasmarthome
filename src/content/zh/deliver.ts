import type { Content } from '../types'

export const deliver: Content['deliver'] = {
  eyebrow: '你会收到什么',
  items: [
    {
      id: 'scope',
      tag: '下单之前',
      title: '书面范围与设备清单',
      body: '房间、设备和工作内容，下单之前先书面确认。',
    },
    {
      id: 'plan',
      tag: '安装之前',
      title: '网络与线路方案',
      body: '主机、无线接入点和布线放在哪里，以及你家的线路能支持什么。',
    },
    {
      id: 'handover',
      tag: '交付时',
      title: '交付资料包',
      body: '管理员账号、设备清单和现场讲解，让你日后可以自己接手系统。',
    },
  ],
}
