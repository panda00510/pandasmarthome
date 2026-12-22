import type { Content } from '../types'

export const hero: Content['hero'] = {
  showroomCta: '体验 3D 样板间',
  eyebrow: '智能家居安装 · 新加坡',
  titleLead: '新加坡智能家居安装，',
  titleAccent: '组屋、公寓与有地住宅。',
  lead: '灯光、空调、窗帘、门锁和摄像头，不管什么品牌，都在一个 App 里控制。系统跑在你家的主机上，断网照常用，系统本身也不收月费。',
  primaryCta: '预约咨询',
  secondaryCta: '查看安装内容',
  ctaNote: '中英文均可沟通 · 全岛组屋、公寓与有地住宅',
  renderAlt: '3D 样板间客厅的渲染图：傍晚，灯已打开',
  trust: [
    '本地运行，断网照常工作',
    '自由混搭品牌，不被绑定',
    '开灯不需要月费订阅',
    '管理员账号和设备清单交到你手上',
  ],
  also: {
    label: '我们还做',
    signage: 'Panda Signage 信息屏',
    hardware: 'Panda Control 会议室中控',
    software: 'WhatsApp AI 客服',
  },
  protocols: '支持 Zigbee · Thread · Matter',
  imageAlt: '示意图：配有转角沙发、窗帘和轨道灯的现代客厅',
  panel: {
    title: '我的家',
    subtitle: '系统运行正常',
    rooms: ['客厅', '主卧', '厨房', '卧室'],
    scenes: [
      { name: '早安模式', detail: '窗帘开启 · 空调关闭' },
      { name: '观影模式', detail: '灯光 15% · 窗帘落下' },
      { name: '离家模式', detail: '门锁布防 · 摄像头开启' },
    ],
    status: '本地控制 · 交互演示',
  },
}
