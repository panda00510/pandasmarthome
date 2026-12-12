import type { Content } from '../types'

export const showroom: Content['showroom'] = {
  eyebrow: '3D 样板间',
  title: '动工之前，先走一遍智能化的 HDB 组屋',
  lead: '在浏览器里打开交互式 3D 样板间，逐个房间切换场景，安装之前就看清每个设备能做什么。',
  status: '3D 样板间实录',
  play: '播放样板间短片',
  pause: '暂停样板间短片',
  plans: [
    { id: '3room', label: 'HDB 三房式' },
    { id: '4room', label: 'HDB 四房式' },
    { id: '5room', label: 'HDB 五房式' },
  ],
}
