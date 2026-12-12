import type { Content } from '../types'

export const compatibility: Content['compatibility'] = {
  eyebrow: '设备兼容',
  title: '我们常见的整合品牌与系统',
  lead: '以下是我们在新加坡住宅中常遇到的品牌示例，并非销售目录。有些产品支持本地接入，有些只能通过云端接口——我们会在写进方案前确认具体型号。',
  groups: [
    {
      title: '灯光与开关',
      brands: [
        'Philips Hue',
        'IKEA',
        'Aqara',
        'Sonoff',
        'Shelly',
        'Yeelight',
        '基于 Tuya 的品牌',
        'Zigbee 与 Matter 开关',
      ],
    },
    {
      title: '空调与风扇',
      brands: [
        'Daikin',
        'Mitsubishi Electric',
        'Panasonic',
        'LG',
        'Samsung',
        'Midea',
        '红外控制分体机',
        'DC 吊扇',
      ],
    },
    {
      title: '窗帘、百叶与电机',
      brands: [
        'Aqara',
        'SwitchBot',
        'Zemismart',
        'Somfy',
        'Dooya',
        'Tuya 电机控制器',
      ],
    },
    {
      title: '门锁、门禁与传感器',
      brands: [
        'igloohome',
        'Yale',
        'Samsung 智能门锁',
        'Kaadas',
        'Aqara 传感器',
        'SwitchBot',
        'Zigbee 与 Z-Wave 门磁',
      ],
    },
    {
      title: '摄像头与录像',
      brands: [
        'Reolink',
        'Hikvision',
        'Dahua',
        'Ubiquiti',
        'ONVIF / RTSP 摄像头',
        'Frigate 本地录像',
      ],
    },
    {
      title: '语音、影音与生态',
      brands: [
        'Apple Home',
        'Google Home',
        'Amazon Alexa',
        'Sonos',
        'Chromecast',
        '本地语音助手',
      ],
    },
  ],
  disclaimer:
    'Panda 智能通过支持的连接方式集成兼容的第三方产品。相关产品名称及商标归各自所有，设备兼容不代表与相关品牌存在官方合作或认可关系。',
}
