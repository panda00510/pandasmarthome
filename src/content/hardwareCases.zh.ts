import type { HardwareCasesCopy } from './hardwareCases'

/**
 * 其他品牌的公开产品与安装。只在 /products/ 与 /signage/ 加载。
 * 每个数字都来自所链的官方页面。id 与 hardwareCases.en.ts 一致。
 * 这些不是 SmartPanda 的项目。
 */
export const hardwareCases: HardwareCasesCopy = {
  eyebrow: '第三方示例',
  lead: '以下是其他品牌已经公开的产品和安装。SmartPanda 不销售这些产品，也没有安装它们。每个数字都摘自所链的官方页面，页面内容以后可能改。新加坡住宅怎么规划，请看指南链接，不要把这份清单当成选型说明。',
  thirdParty: '第三方示例',
  examplesLink: '第三方示例',
  sourcesLabel: '官方来源：',
  guidesLabel: '本站相关页面：',
  ourProjectsTitle: '我们的项目',
  ourProjectsBody: 'SmartPanda 自己的项目照片会放在这里。这一页目前还没有。',
  groups: [
    {
      id: 'lighting',
      place: 'switches-lighting',
      title: '照明与智能开关',
      cases: [
        {
          id: 'hue-white-color-e27',
          name: 'Hue 彩光入门套装，3 只 E27',
          brand: 'Philips Hue（Signify）',
          problem:
            '一只能用应用程序改变颜色和亮度的螺口灯泡。Signify 印度页面上这套装（EAN 8719514457751）目前标为不再供应；下面的数字是该页仍公布的规格。',
          specs: [
            '三只 E27 A60 灯泡和一台 Hue Bridge，另附网线与电源适配器。',
            '4000 K 时 1,055 流明，2700 K 时 806 流明。每只灯泡 9.5 W、220–240 V，直径 60 mm，高 110 mm，重 67 g。',
            'Bridge 页面写明最多 50 只灯泡，直径 88 mm，高 26 mm，频段 2400–2483.5 MHz，适配器 100–240 V。',
            '该页写明使用 Bluetooth 与 Zigbee，并写有「超过 1600 万种颜色」。',
          ],
          sources: [
            {
              label: 'Philips Hue 印度站 — 套装 8719514457751',
              href: 'https://www.philips-hue.com/en-in/p/hue-white-and-color-ambiance-starter-kit-3-e27-smart-bulbs-1100/8719514457751',
            },
          ],
          guides: ['guides/smart-switch-or-smart-bulb/', 'solutions/smart-lighting/'],
          image: {
            alt: '第一代 Philips Hue Bridge 与两只变色灯泡的照片',
            note: '照片拍的是第一代 Philips Hue Bridge 和两只变色灯泡，拍摄于 2014 年。它不是上面这套入门套装的照片。',
            credit: 'Sho Hashimoto，经由 Wikimedia Commons',
            creditHref: 'https://commons.wikimedia.org/wiki/File:Philips_Hue_hub_and_2_bulbs.jpg',
            license: 'CC BY 2.0',
            licenseHref: 'https://creativecommons.org/licenses/by/2.0',
          },
        },
        {
          id: 'aqara-switch-h1-eu',
          name: '智能墙壁开关 H1 EU（无零线）',
          brand: 'Aqara（绿米联创）',
          problem:
            '给底盒里没有零线的灯回路用的墙壁开关。说明书写明需要兼容的 Zigbee 3.0 网关。公布尺寸是欧规 / 86 mm 面板；本页不声称它适合新加坡每一种底盒。',
          specs: [
            '型号 WS-EUK01（单键）与 WS-EUK02（双键），85.8 × 86 × 37.55 mm。',
            '100–250 V AC，50/60 Hz，电阻性负载最大 8 A。Zigbee 3.0。',
            '英文说明书写明典型最小负载为 3 W。',
          ],
          sources: [
            {
              label: 'Aqara 规格页',
              href: 'https://www.aqara.com/en/product/smart-wall-switch-h1-eu-no-neutral/specs/',
            },
            {
              label: '英文使用手册（PDF）',
              href: 'https://www.aqara.com/wp-content/uploads/2023/05/Smart-Wall-Switch-H1-No-Neutral_Manual_EN.pdf',
            },
          ],
          guides: ['guides/no-neutral-smart-switches/', 'guides/smart-switch-or-smart-bulb/', 'solutions/smart-lighting/'],
        },
      ],
    },
    {
      id: 'sensors',
      place: 'sensors',
      title: '传感器',
      cases: [
        {
          id: 'aqara-motion-p1',
          name: '人体传感器 P1',
          brand: 'Aqara',
          problem: '一枚电池供电的小传感器，用来上报有人移动，并通过 Aqara 的 Zigbee 网关与其他设备联动。',
          specs: [
            '型号 MS-S02。规格页写明探测角度约 170°，探测距离约 7 m。',
            '33.1 × 33.1 × 41.6 mm，33 g，两节 CR2450 电池。',
            'Zigbee 3.0，2.4 GHz。工作温度 −10°C 至 55°C。',
          ],
          sources: [
            {
              label: 'Aqara 规格页',
              href: 'https://www.aqara.com/en/product/motion-sensor-p1/specs/',
            },
          ],
          guides: ['guides/presence-sensor-mmwave-radar-vs-motion/', 'guides/water-smoke-humidity-sensors-singapore/'],
        },
        {
          id: 'aqara-door-window-t1',
          name: '门窗传感器 T1',
          brand: 'Aqara',
          problem: '一枚门磁，用来上报门或窗是否离开了磁铁。',
          specs: [
            '型号 DW-S03D。最大探测距离 22 mm。电池标为 CR1632。',
            '传感器本体 41 × 22 × 11 mm。Zigbee 3.0。',
            '工作温度 −10°C 至 45°C，湿度 0–95% RH，无凝露。',
          ],
          sources: [
            {
              label: 'Aqara 规格页',
              href: 'https://www.aqara.com/en/product/door-and-window-sensor-t1/door-and-window-sensor-t1-specs/',
            },
          ],
          guides: ['guides/water-smoke-humidity-sensors-singapore/', 'solutions/energy-monitoring/'],
        },
        {
          id: 'aqara-water-leak-t1',
          name: '水浸传感器 T1',
          brand: 'Aqara',
          problem: '用来上报从干到湿、或从湿到干的变化，以便漏水时推送通知。手册写明它只适合便利和提醒，不应作为安防设备使用。',
          specs: [
            '型号 WL-S02D。Zigbee 3.0。手册列出的电池为 CR2032。',
            '公布尺寸为 ⌀ 50 × 50 × 15 mm。',
            '工作温度 −10°C 至 55°C。手册写明仅限室内使用。',
          ],
          sources: [
            {
              label: '使用手册（PDF）',
              href: 'https://www.aqara.com/wp-content/uploads/2023/10/Water-Leak-Sensor-T1_UM.pdf',
            },
          ],
          guides: ['guides/water-smoke-humidity-sensors-singapore/', 'solutions/energy-monitoring/'],
        },
      ],
    },
    {
      id: 'locks',
      place: 'curtains-locks-security',
      title: '智能门锁',
      cases: [
        {
          id: 'igloohome-deadbolt-2s',
          name: 'Deadbolt 2S Metal Grey',
          brand: 'igloohome',
          problem: '给木制平开门用的锁舌。可以用密码或蓝牙钥匙打开，包装里仍有机械钥匙。产品页写明，锁具接受密码时不需要连上互联网。',
          specs: [
            '木制平开门，门厚 35–60 mm，背距 60 或 70 mm。入户可用密码、蓝牙钥匙或机械钥匙（页面列出 4 把）；出门用旋钮。',
            '四节 AA 碱性电池，标称续航最长 1 年，并可用 9 V 电池应急供电。',
            'IP65，ANSI Grade 2。同一页写明应装在有遮蔽处，不要淋雨。',
            'igloohome 欧洲商店页面写明「新加坡设计，中国制造」。',
          ],
          sources: [
            {
              label: 'igloohome 产品页',
              href: 'https://www.igloohome.co/products/deadbolt-2s-metal-grey',
            },
            {
              label: 'igloohome 欧洲商店（产地）',
              href: 'https://store-eu.igloohome.co/products/deadbolt-2s-metal-grey',
            },
          ],
          guides: ['guides/smart-door-lock-guide/', 'solutions/smart-door-locks/'],
        },
        {
          id: 'yale-ydm7116a',
          name: 'YDM7116A',
          brand: 'Yale（亚萨合莱），新加坡产品页',
          problem: '给木门用的插芯锁，支持指纹、密码和卡片，并附机械钥匙。Yale 新加坡页面写明，Yale Home 应用和远程开锁需要另购模块与网关。',
          specs: [
            '门厚 40–80 mm，背距 70 mm。指纹、密码、RFID 卡各最多 100 个。机械钥匙 2 把。',
            'AA 电池。公布的电池寿命为 3,000 次循环。',
            '前面板（不含执手）深 40 mm × 宽 68 mm × 高 340 mm。',
          ],
          sources: [
            {
              label: 'Yale 新加坡 — YDM7116A',
              href: 'https://www.yalesmart.com/sg/sgaa-ydm7116a',
            },
          ],
          guides: ['guides/smart-door-lock-guide/', 'solutions/smart-door-locks/'],
        },
      ],
    },
    {
      id: 'doorbells',
      place: 'curtains-locks-security',
      title: '可视门铃与摄像头',
      cases: [
        {
          id: 'aqara-doorbell-g4',
          name: '智能可视门铃 G4',
          brand: 'Aqara',
          problem: '带室内叮咚中继的门铃摄像头。录像可以存在中继器的 microSD 卡上，容量上限以规格页所写为准。',
          specs: [
            '1080p 视频，162° 视场角，IP66。门铃尺寸 141.5 × 65 × 30.4 mm。',
            '六节 AA 电池，或 12–24 V AC / 8–24 V DC 有线供电。',
            'Wi-Fi 2.4 GHz，IEEE 802.11 b/g/n。中继器本地存储最高 512 GB microSD 卡。',
          ],
          sources: [
            {
              label: 'Aqara 欧洲规格页',
              href: 'https://eu.aqara.com/en-eu/pages/product-specs/smart-video-doorbell-g-4',
            },
          ],
          guides: ['guides/smart-home-privacy-local-vs-cloud/', 'guides/ai-upgrade-existing-cctv/', 'solutions/smart-door-locks/'],
        },
        {
          id: 'nest-doorbell-battery',
          name: 'Nest Doorbell（电池款）',
          brand: 'Google Nest',
          problem: '电池供电的可视门铃，画面是竖向的，能看到门口的人。Google 规格页写明它不能连续录制 24 小时录像。',
          specs: [
            '高清视频 960 × 1280 像素，最高 30 帧/秒。对角视场角 145°。130 万像素传感器。',
            '宽 46 mm × 深 24.1 mm × 高 160 mm，重 206 g。',
            '内置 6 Ah、3.65 V 电池，或使用原有 8–24 V AC、10 VA、50/60 Hz 门铃线。',
            'Wi-Fi 802.11 a/b/g/n/ac，2.4 GHz 与 5 GHz。IP54。工作温度 −20°C 至 40°C。',
            '随机包含最多 3 小时的事件录像。更长的保存时间是该页所说的另行订阅。',
          ],
          sources: [
            {
              label: 'Google Store 规格页',
              href: 'https://store.google.com/us/product/nest_doorbell_specs?hl=en-US',
            },
          ],
          guides: ['guides/smart-home-privacy-local-vs-cloud/', 'guides/ai-upgrade-existing-cctv/'],
        },
      ],
    },
    {
      id: 'curtains',
      place: 'curtains-locks-security',
      title: '窗帘电机',
      cases: [
        {
          id: 'aqara-curtain-e1-track',
          name: '智能窗帘电机 E1（轨道版）',
          brand: 'Aqara',
          problem: '装在已有 U 型轨或 I 型轨上的电池电机。产品页写明轨道版不适用于窗帘杆。',
          specs: [
            '145.7 × 96 × 46 mm。Zigbee 3.0。运行速度 12 cm/s，额定扭矩 0.2 N·m，输入 5 V，7.5 W。',
            '产品页写明最大负载 12 kg，以及 6,000 mAh 电池、标称最长一年。同一页写明实际续航会随窗帘重量、轨道长度和摩擦力变化。',
          ],
          sources: [
            {
              label: 'Aqara 规格页',
              href: 'https://www.aqara.com/en/product/curtain-driver-e1-track-version/specs/',
            },
            {
              label: 'Aqara 产品页',
              href: 'https://www.aqara.com/en/product/curtain-driver-e1-track-version/',
            },
          ],
          guides: ['guides/motorised-curtains-guide/', 'solutions/motorised-curtains/'],
        },
        {
          id: 'switchbot-curtain-3',
          name: 'Curtain 3',
          brand: 'SwitchBot',
          problem: '夹在已有窗帘杆或 U 型轨上的电机，用内置电池或另购的太阳能板供电。',
          specs: [
            '主机 42 × 51 × 173 mm，280 g。Bluetooth 5.0。USB-C，5 V 1 A，3,350 mAh 电池。页面列出的最大行程为 3 m。',
            '页面写明杆式版本最多 15 kg，U 型轨版本最多 16 kg。规格栏写的是实验室测试最多 15 kg。',
            '标称续航 8 个月的测试条件是：8 kg 窗帘、3 m 轨道、每天开合一次、25°C。太阳能板另行购买。',
          ],
          sources: [
            {
              label: 'SwitchBot Curtain 3',
              href: 'https://www.switch-bot.com/pages/switchbot-curtain-3',
            },
          ],
          guides: ['guides/motorised-curtains-guide/', 'solutions/motorised-curtains/'],
        },
      ],
    },
    {
      id: 'climate',
      place: 'hubs-gateways',
      title: '空调与热水器控制',
      cases: [
        {
          id: 'sensibo-air',
          name: 'Sensibo Air',
          brand: 'Sensibo',
          problem: '给已经有红外遥控器的空调用的控制器，以便用应用程序定时。支持页写明它需要对着室内机。',
          specs: [
            '65 × 65 × 17 mm。Wi-Fi 802.11 b/g/n、2.4 GHz，以及低功耗蓝牙。',
            '适用于带遥控器的空调或热泵。红外直线距离最长 6 m。',
            '温度传感器 −10°C 至 85°C，灵敏度 ±0.5°C。湿度 0–100% RH，灵敏度 ±3% RH。',
          ],
          sources: [
            {
              label: 'Sensibo 支持页 — Sensibo Air',
              href: 'https://support.sensibo.com/products/air/',
            },
          ],
          guides: ['guides/smart-aircon-control/', 'solutions/smart-aircon-control/'],
        },
        {
          id: 'daikin-mobile-controller',
          name: 'Daikin Mobile Controller',
          brand: '大金，新加坡消费者网站',
          problem: '用手机控制兼容的大金分体空调，在家用家里的 Wi-Fi，出门用移动网络。大金新加坡页面写明，选定型号需要无线网卡，功能因型号而异。',
          specs: [
            '在家和出门都可以设置模式、温度、风速和风向，并接收故障通知。',
            '每周定时为 7 天、每天 6 段，每段可以设运行模式和温度。',
            '页面写明的网卡型号为 BRP072A42，用于该页列出的分体型号。页面同时写明网卡只安装在选定室内机内部。',
          ],
          sources: [
            {
              label: '大金新加坡 — Wi-Fi 设置',
              href: 'https://www.daikin.com.sg/wifi-setup/',
            },
          ],
          guides: ['guides/smart-aircon-control/', 'solutions/smart-aircon-control/'],
        },
        {
          id: 'ariston-velis-tech-wifi',
          name: 'Velis Tech Wi-Fi',
          brand: 'Ariston',
          problem: '一台可以用 Ariston NET 应用做定时的电储水热水器。数字来自 Ariston 英国产品页。本站不声称该型号在新加坡有现货。',
          specs: [
            '45 升与 80 升。3 kW，230–240 V，50 Hz。IPX4。最高工作温度 65°C。',
            '该页把机身深度写成 27 cm。',
            '温升 50°C 的加热时间：45 升 60 分钟，80 升 112 分钟。空机重量 25 kg 与 35 kg。',
            '两个容量都标为兼容 Ariston NET。',
          ],
          sources: [
            {
              label: 'Ariston 英国 — Velis Tech Wi-Fi',
              href: 'https://www.ariston.com/en-uk/products/water-heaters/electric-storage-water-heaters/velis-tech-wifi-1',
            },
          ],
          guides: ['solutions/energy-monitoring/'],
        },
      ],
    },
    {
      id: 'voice',
      place: 'desk',
      title: '语音助手与控制面板',
      cases: [
        {
          id: 'homepod-mini-2',
          name: 'HomePod mini 2',
          brand: 'Apple',
          problem: '一台可以用语音应答、并在 Apple 的平台上控制家庭设备的小音箱。下面的数字来自 Apple 的规格页。',
          specs: [
            '高 84.3 mm，宽 97.9 mm，重 335 g。',
            'Wi-Fi 6E（802.11ax）、Bluetooth 6、Thread，以及温度与湿度传感器。',
            '电源适配器标为 100–240 V、50–60 Hz。工作温度 0°C 至 35°C。',
          ],
          sources: [
            {
              label: 'Apple — HomePod mini 规格',
              href: 'https://www.apple.com/homepod-mini/specs/',
            },
          ],
          guides: ['guides/local-smart-home-vs-google-apple-smartthings/'],
        },
        {
          id: 'nest-hub-2nd-gen',
          name: 'Nest Hub（第二代）',
          brand: 'Google',
          problem: '放在桌面或台面上的触控屏，带麦克风，用来语音询问和控制智能家居。',
          specs: [
            '7 英寸触控屏，1024 × 600。高 120.4 mm，宽 177.4 mm，深 69.5 mm。重 558 g。',
            'Wi-Fi 802.11 b/g/n/ac，2.4 GHz 与 5 GHz；Bluetooth 5.0；2.4 GHz 的 802.15.4。',
            '43.5 mm 驱动单元的全频扬声器，三颗远场麦克风。温度传感器。15 W 适配器，100–240 V。',
          ],
          sources: [
            {
              label: 'Google Nest 帮助 — 设备规格',
              href: 'https://support.google.com/googlehome/answer/7072284?hl=en',
            },
          ],
          guides: ['guides/local-smart-home-vs-google-apple-smartthings/', 'guides/home-assistant-touch-panel-buy-or-build/'],
        },
        {
          id: 'echo-4th-gen',
          name: 'Echo（第四代）',
          brand: 'Amazon',
          problem: '一台带 Zigbee 与 Matter 设备网关的语音音箱。数字来自 Amazon 自己的这一代产品页面。',
          specs: [
            '144 × 144 × 133 mm，970 g。该页写明实际尺寸和重量可能因生产批次而不同。',
            '双频 Wi-Fi 802.11 a/b/g/n/ac（2.4 与 5 GHz）。网关写明为低功耗蓝牙 Mesh、Zigbee、Matter 以及 Thread 边界路由器。',
            '3.0 英寸（76.2 mm）低音单元，两只 0.8 英寸（20 mm）高音单元。包装清单里有一只 30 W 电源适配器。',
          ],
          sources: [
            {
              label: 'Amazon 产品页 — Echo（第四代）',
              href: 'https://www.amazon.com.au/dp/B085HKT3TB',
            },
          ],
          guides: ['guides/local-smart-home-vs-google-apple-smartthings/'],
        },
      ],
    },
    {
      id: 'commercial',
      place: 'signage',
      title: '商用显示',
      cases: [
        {
          id: 'changi-wonderfall',
          name: 'The Wonderfall，第二航站楼',
          brand: '樟宜机场集团',
          problem: '出发大厅里的一块大型数字屏幕。这是樟宜机场自己的装置，写在机场 2023 年 11 月 1 日的新闻稿里，不是 SmartPanda 的项目。',
          specs: [
            '樟宜机场集团的新闻稿写明，第二航站楼于 2023 年 11 月 1 日全面重新开放。',
            '稿中把 The Wonderfall 写成出发大厅里一座 14 米高的数字屏幕，设在垂直花园之中。',
          ],
          sources: [
            {
              label: '樟宜机场集团新闻稿，2023 年 11 月 1 日',
              href: 'https://www.mynewsdesk.com/sg/changiairport/pressreleases/refreshed-changi-airport-terminal-2-fully-reopens-3283210',
            },
          ],
          guides: ['guides/led-video-wall-installation-singapore/', 'guides/digital-signage-small-office-shop-singapore/'],
        },
        {
          id: 'jcdecaux-digital-mural',
          name: 'Digital Mural，第二航站楼入境检查大厅',
          brand: '德高（JCDecaux）与樟宜机场集团',
          problem: '入境检查大厅里的大块 LED 屏，和静态灯箱组合在一起。德高新加披的稿件日期是 2016 年 12 月 16 日。它写的是当时的启用，不是一份现行清单。',
          specs: [
            '稿件描述的是第二航站楼入境检查大厅的一对屏幕。',
            '每一组把两块 33 平方米的背光灯箱，和一块 40 平方米、点间距 4.8 mm 的高清 LED 屏组合在一起。',
          ],
          sources: [
            {
              label: '德高新加披新闻稿，2016 年 12 月 16 日',
              href: 'https://www.jcdecaux.com.sg/news-and-press-releases/jcdecaux-unveils-digital-mural-new-spectacular-media-landmark-singapore',
            },
          ],
          guides: ['guides/led-video-wall-installation-singapore/'],
        },
        {
          id: 'changi-digital-network',
          name: 'Digital Network',
          brand: '樟宜机场集团',
          problem: '设在商店和贵宾室附近的一组数字广告屏。描述来自樟宜机场集团现行的广告页面。',
          specs: [
            '该页写明全机场共 130 块屏幕。',
            '页面把它们写成 86 英寸、可播动态内容的屏幕，位于销售点和航空公司贵宾室附近。',
          ],
          sources: [
            {
              label: '樟宜机场集团 — 广告',
              href: 'https://www.changiairport.com/en/corporate/partnering-us/advertising-and-sponsorship.html',
            },
          ],
          guides: ['guides/digital-signage-small-office-shop-singapore/'],
        },
      ],
    },
  ],
}
