import type { Content } from '../types'

export const situations: Content['situations'] = {
  eyebrow: '按情境',
  items: [
    {
      id: 'away',
      path: 'solutions/away-from-home/',
      title: '出门在外',
      body: '出门一键全关，不在家时只收值得看的警报，回到家房间已经凉了。',
      imageAlt: '3D 样板间离家模式的渲染图，灯已关闭',
    },
    {
      id: 'nights',
      path: 'solutions/nights-and-sleep/',
      title: '睡前与夜间',
      body: '床边一个睡前按键，入睡后空调自动放缓，夜里起身有低亮度的灯。',
      imageAlt: '3D 样板间卧室夜间的渲染图，只开着一盏床头灯',
    },
    {
      id: 'family',
      path: 'solutions/family-home/',
      title: '几代同住',
      body: '谁都会用的墙面开关，每人一个门锁密码，不装摄像头也能照看长辈。',
      imageAlt: '3D 样板间全屋傍晚的渲染图，各房间亮着灯',
    },
  ],
}
