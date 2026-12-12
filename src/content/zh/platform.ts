import type { Content } from '../types'

export const platform: Content['platform'] = {
  compatLabel: '兼容性与协议',
  protocolsTitle: '我们支持的协议',
  protocols: [
    { label: 'Matter', note: '跨品牌标准，设计上即为本地通信' },
    { label: 'Thread', note: '适合电池设备的低功耗网状网络' },
    { label: 'Zigbee', note: '成熟的灯光与传感器网络' },
    { label: 'Z-Wave', note: '独立频段，门锁类表现稳定' },
    { label: 'Wi-Fi / 局域网', note: '厂商开放本地接口时优先使用' },
    { label: '蓝牙 LE', note: '人员感知、追踪器与小型传感器' },
    { label: 'ESPHome', note: '定制传感器与控制器' },
    { label: 'MQTT / Modbus', note: '逆变器、电表与工业设备' },
  ],
}
