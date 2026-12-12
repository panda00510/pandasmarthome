import type { Content } from '../types'

export const nav: Content['nav'] = {
  items: [
    { id: 'solutions', label: '按功能与场景' },
    { id: 'products', label: '桌面 AI 设备' },
    { id: 'software', label: '软件定制' },
    { id: 'homes', label: '按住宅类型' },
    { id: 'process', label: '安装流程' },
  ],
  showroom: '3D 样板间',
  cta: '咨询项目',
  groups: {
    hardware: 'AI 硬件',
    smartHome: '智能家居',
    business: '商业方案',
    resources: '资料',
  },
}
