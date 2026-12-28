import type { Content } from '../types'

export const nav: Content['nav'] = {
  items: [
    { id: 'solutions', label: '按功能与场景' },
    { id: 'software', label: 'WhatsApp AI 客服' },
    { id: 'custom', label: '小型系统定制与维护' },
    { id: 'homes', label: '按住宅类型' },
    { id: 'process', label: '安装流程' },
  ],
  showroom: '3D 样板间',
  cta: '咨询项目',
  groups: {
    smartHome: '智能家居',
    business: '企业与门店',
    resources: '资料',
  },
}
