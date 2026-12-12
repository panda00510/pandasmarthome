import type { Content } from '../types'

export const platform: Content['platform'] = {
  protocolsTitle: 'Protocols we work with',
  compatLabel: 'Compatibility and protocols',
  protocols: [
    { label: 'Matter', note: 'Cross-brand standard, local by design' },
    { label: 'Thread', note: 'Low-power mesh for battery devices' },
    { label: 'Zigbee', note: 'Mature mesh for lights and sensors' },
    { label: 'Z-Wave', note: 'Separate radio band, strong for locks' },
    { label: 'Wi-Fi / LAN', note: 'Local APIs where the vendor exposes them' },
    { label: 'Bluetooth LE', note: 'Presence, trackers, compact sensors' },
    { label: 'ESPHome', note: 'Custom sensors and controllers' },
    { label: 'MQTT / Modbus', note: 'Inverters, meters, industrial gear' },
  ],
}
