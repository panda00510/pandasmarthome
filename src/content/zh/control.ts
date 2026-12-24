import type { Content } from '../types'

/** /zh/room-control/：与 ../en/control.ts 同一批改。参考起价的来由写在英文文件顶部。 */
export const control: Content['control'] = {
  navLabel: 'Panda Control 会议室中控',
  sectionEyebrows: { capabilities: '功能', devices: '可控设备', package: '会议室方案', process: '流程' },
  eyebrow: 'Panda Control',
  title: '会议室中控，不用请编程师',
  lead: '一块平板管好整间会议室：开会、切信号源、调音量、转摄像机、散会。Panda Control 装在你大楼里的一台小电脑上，在浏览器里配置，改动几分钟就能完成，不必再请人编程。',
  metaTitle: '新加坡会议室中控｜Panda Control',
  metaDescription: 'Panda Control：为新加坡办公室、培训室和教室提供会议室 AV 中控。在浏览器里配置，系统跑在现场，每间 S$1,200 起。',
  whoTitle: '适合谁',
  audiences: ['中小会议室', '培训室', '教室', '诊所和办公室', '活动与多功能厅'],
  groupsTitle: '能做什么',
  groups: [
    {
      id: 'tablet',
      title: '每间会议室一块平板',
      body: '大按钮只放大家真正会用的操作：开会、散会、切换屏幕上的内容、调音量、静音、摄像机调到预置位。',
      items: ['开会 / 散会', '信号源', '音量与静音', '摄像机预置位'],
    },
    {
      id: 'designer',
      title: '在浏览器里配置',
      body: '贴上会议室的设备清单，Panda Control 自动生成房间、场景和第一版平板界面。在可视化设计器里调整按钮后发布，平板会自己更新。',
      items: ['导入设备清单', '可视化设计器', '草稿、检查、发布'],
    },
    {
      id: 'scenes',
      title: '一键控制整间房',
      body: '一个房间场景按正确顺序打开显示、切信号源、设好声音、放下幕布。同一个场景可以在平板上点，也可以定时执行。',
      items: ['房间场景', '投影与幕布模式', '可分隔会议室'],
    },
    {
      id: 'schedule',
      title: '定时与节假日',
      body: '每晚 10 点自动结束所有会议，或工作日 7:45 自动开好房间。公共假期可以跳过。',
      items: ['每周或仅一次', '跳过公共假期'],
    },
    {
      id: 'test',
      title: '先测好再接真机',
      body: '每台设备都可以先在模拟模式下跑。再逐台切到真实设备，逐台测试连接。',
      items: ['模拟模式', '逐台测试', '实时状态'],
    },
    {
      id: 'local',
      title: '跑在你的网络里',
      body: '现场一台小型 Linux 电脑运行中控服务。它为局域网设计，不对互联网开放，平板也可以锁定在本房间使用。',
      items: ['现场主机', '局域网', '平板 PIN 或设备锁定'],
    },
  ],
  devicesTitle: '能控制哪些设备',
  devicesLead: 'Panda Control 已有下面这些协议和产品系列的驱动。不在清单上的设备，告诉我们型号，报价前先核对。',
  devices: [
    {
      id: 'displays',
      title: '显示器与投影机',
      items: ['PJLink 显示器和投影机（Epson、Panasonic、Sony、Sharp、NEC、Optoma、BenQ）', '华为 IdeaHub'],
    },
    {
      id: 'video',
      title: '视频切换与 LED',
      items: ['Extron SIS 矩阵', 'Kramer Protocol 3000', 'Lightware LW3', 'Blustream', 'Blackmagic Videohub', 'NovaStar 与 Pixelhue 处理器'],
    },
    {
      id: 'audio',
      title: '音频与话筒',
      items: ['Q-SYS', 'Biamp Tesira', 'Shure', 'Yamaha MTX、TF、ADECIA', 'Bose ControlSpace', 'Audio-Technica', 'Allen & Heath', 'Behringer'],
    },
    {
      id: 'cameras',
      title: '摄像机',
      items: ['Sony VISCA over IP', 'VISCA over TCP 云台摄像机'],
    },
    {
      id: 'lighting',
      title: '灯光与继电器',
      items: ['Art-Net', 'Sunlite', 'Avolites', 'Modbus TCP 继电器'],
    },
  ],
  devicesNote: '多数驱动按各厂商公开的控制协议编写。你房间里的每台设备都会在交付前到现场测试。品牌名归各自所有者，不代表合作关系。',
  packageTitle: '会议室方案',
  packageLead: '中控、门牌和走廊信息屏一起装，预约、显示和控制都在一个地方完成。',
  packageItems: [
    {
      id: 'control',
      title: '房间里的 Panda Control',
      body: '平板负责开会、切信号源和调声音。',
    },
    {
      id: 'panels',
      title: '门外的门牌',
      body: 'Panda Signage 显示房间是否空闲、下一场是什么。',
    },
    {
      id: 'signage',
      title: '大堂的信息屏',
      body: '房间列表、指引和通知，由同一个 Panda Signage 后台管理。',
    },
  ],
  compareTitle: '和大品牌中控比，它适合哪里',
  compare: [
    {
      title: '不用另请编程',
      body: '很多中控系统要由认证编程师配置，每次改动都是一单新活。Panda Control 在浏览器里配置，改个信号源名字、加个预置位，几分钟就能发布。',
    },
    {
      title: '用你现有的设备',
      body: '它通过各设备自己的网络协议控制显示器、矩阵、音频处理器和摄像机，房间里已经装了其他品牌的设备也可以。',
    },
    {
      title: '为日常会议室而做',
      body: '适合中小会议室、培训室和教室。如果顾问的设计规范指定了中控品牌，就按规范来。',
    },
  ],
  processTitle: '一间会议室怎么装',
  steps: [
    { title: '发来设备清单', body: '按房间列出：显示、信号源、音频、摄像机、灯光和窗帘。' },
    { title: '核对并报价', body: '我们逐个型号对照驱动，写出范围和价格。' },
    { title: '先在模拟中搭好', body: '房间、场景和平板界面先搭好试过，再接任何设备。' },
    { title: '现场接线', body: '每台设备逐一切到真机并测试。' },
    { title: '交付', body: '带你的团队用平板，并交付管理员权限和设备清单。' },
  ],
  priceTitle: '价格',
  priceBody: '以下是参考起价。平板和现场小电脑不含在内；同一地点的几间会议室可以共用一台电脑，两者都按成本列在报价里。实际价格在看过设备清单后写进书面报价。',
  priceLabel: '参考价',
  priceFrom: '{amount} 起',
  prices: [
    {
      title: '第一间会议室',
      body: '为一间会议室装好 Panda Control：现场接好并测试设备，配置房间场景和平板界面，并教员工使用。',
      priceSgd: 1200,
    },
    {
      title: '每多一间',
      body: '同一地点再加一间会议室，共用同一台现场电脑。',
      priceSgd: 800,
    },
    {
      title: '会议室方案',
      body: '房间里的 Panda Control，加上门外的 Panda Signage 门牌，预约和控制在一个地方完成。',
      priceSgd: 1500,
    },
  ],
  pilotTitle: '先从一间开始',
  pilotBody: '可以先在一间会议室试用 Panda Control。欢迎咨询试点房间。',
  enquire: '聊聊你的会议室',
  enquireAll: '你好 Panda 智能，我想了解会议室用的 Panda Control。房间数量 / 主要设备：',
  homeTitle: 'Panda Control',
  homeLead: '用平板控制会议室：显示、信号源、声音、摄像机和灯光。在浏览器里配置，不用请编程师。',
  homeCta: '了解 Panda Control',
  finePrint: [
    '本页大图是 Panda Control 平板界面的真实截图，房间和设备是示例数据，不是客户现场。',
    '设备支持哪些操作取决于型号和固件。每台设备都会在交付前到现场测试。',
    'Panda Control 跑在局域网里。标准安装不包含远程访问。',
  ],
  faqTitle: '询价之前',
  faq: [
    {
      q: '它能取代 Crestron 或 Extron 中控吗？',
      a: '在日常会议室和培训室里，它可以做同样的事：一块面板控制显示、信号源、声音和摄像机。如果项目规范指定了中控品牌，就按规范来。',
    },
    {
      q: '要买新的 AV 设备吗？',
      a: '通常不用。Panda Control 通过各设备自己的网络协议控制显示器、矩阵、音频处理器和摄像机。把型号发给我们，报价前先核对。',
    },
    {
      q: '靠什么运行？',
      a: '你大楼里一台小型 Linux 电脑（例如迷你主机），加上每间会议室一块平板。两者都会在报价里列明。',
    },
    {
      q: '谁可以改按钮？',
      a: '在浏览器设计器里改，存为草稿再发布到平板。可以由我们来改，也可以教你的团队自己改。',
    },
    {
      q: '需要连互联网吗？',
      a: '不需要。它跑在你的局域网里，不应该能从互联网访问，标准安装也不包含远程访问。',
    },
  ],
}
