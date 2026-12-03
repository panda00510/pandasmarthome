/**
 * ESP32 hardware examples shown inside the existing groups on /products/.
 * Names and summaries live in hardwareCases.en.ts and hardwareCases.zh.ts
 * and load only with that page. The page renders the photo, name, maker,
 * chip and summary. It does not render a source caption, a third-party
 * label, a link, or an "our projects" note.
 *
 * Official pages and image files (not shown on the site):
 * - waveshare-esp32-p4-86-panel
 *   https://www.waveshare.net/shop/ESP32-P4-86-Panel-ETH-2RO.htm
 *   https://www.waveshare.net/photo/development-board/ESP32-P4-86-Panel-ETH-2RO/ESP32-P4-86-Panel-ETH-2RO-6.jpg
 * - waveshare-esp32-s3-relay-6ch
 *   https://www.waveshare.net/shop/ESP32-S3-Relay-6CH.htm
 *   https://www.waveshare.net/photo/accBoard/ESP32-S3-Relay-6CH/ESP32-S3-Relay-6CH-1.jpg
 * - seeed-mr60bha2-mmwave
 *   https://www.seeedstudio.com/MR60BHA2-60GHz-mmWave-Sensor-Breathing-and-Heartbeat-Module-p-5945.html
 *   https://files.seeedstudio.com/wiki/mmwave-for-xiao/mr60/mr60bha2.jpg
 * - m5stack-air-quality
 *   https://docs.m5stack.com/en/core/Air_Quality
 *   https://static-cdn.m5stack.com/resource/docs/products/core/AirQ/img-7286a3f4-b08e-4410-85e5-119b69532629.webp
 * - kincony-mt4-motor-controller
 *   https://www.kincony.com/mt4-esp32-s3-4-channel-dc-motor-controller.html
 *   https://www.kincony.com/images/MT4/MT4-1.jpg
 * - m5stack-poe-cam-w
 *   https://docs.m5stack.com/en/unit/Unit_PoE_CAM-W_v1.1
 *   https://m5stack.oss-cn-shenzhen.aliyuncs.com/resource/docs/products/unit/M5PoECAM-W%20V1.1/7.webp
 * - corunsmart-smart-door-lock
 *   https://www.corunsmart.com/smart-door-lock/
 *   https://ecdn6-nc.globalso.com/upload/p/4954/image_other/2026-03/smart-door-lock-esp32.png
 * - espressif-thread-zigbee-gateway
 *   https://www.espressif.com/en/dev-board/esp-thread-border-routerzigbee-gateway-en
 *   https://www.espressif.com/sites/default/files/dev-board/ESP%20Thread%20Border%20Router%20%3A%20%20Zigbee%20Gateway-MB_L_0.png
 * - kincony-kc868-agv3-ir-rf
 *   https://www.kincony.com/esp32s3-smart-ir-rf-controller.html
 *   https://www.kincony.com/images/KC868-AGv3/KC868-AGv3-1.jpg
 * - seeed-xiao-ir-mate
 *   https://www.seeedstudio.com/XIAO-Smart-IR-Mate-p-6492.html
 *   https://files.seeedstudio.com/wiki/XIAO_IR_MATE/1-109990586-XIAO-Smart-IR-Mate.jpg
 * - espressif-esp32-s3-box-3
 *   https://docs.espressif.com/projects/esp-board-manager/en/latest/references/boards/esp32_s3_box_3.html
 *   https://raw.githubusercontent.com/espressif/esp-box/master/docs/_static/hardware_home.png
 * - m5stack-dial
 *   https://docs.m5stack.com/en/core/Dial
 *   https://static-cdn.m5stack.com/resource/docs/products/core/M5Dial/img-25a09e85-7d7b-4f34-abab-c8fa97f55b8f.webp
 *
 * `group` matches an id on /products/: the four install groups, plus `desk`
 * for the desk screen devices section. See also ASSET_SOURCES.md.
 */

export const HARDWARE_CASES = [
  {
    id: 'waveshare-esp32-p4-86-panel',
    group: 'switches-lighting',
    maker: 'Waveshare (微雪电子), Shenzhen',
    chip: 'ESP32-P4 + ESP32-C6-MINI-1U-H8 (Wi-Fi 6 / BLE 5)',
  },
  {
    id: 'waveshare-esp32-s3-relay-6ch',
    group: 'switches-lighting',
    maker: 'Waveshare (微雪电子), Shenzhen',
    chip: 'ESP32-S3 (ESP32-S3-WROOM-1U-N16)',
  },
  {
    id: 'seeed-mr60bha2-mmwave',
    group: 'sensors',
    maker: 'Seeed Technology (Seeed Studio), Shenzhen',
    chip: 'Seeed Studio XIAO ESP32-C6',
  },
  {
    id: 'm5stack-air-quality',
    group: 'sensors',
    maker: 'M5Stack Technology Co., Ltd, Shenzhen',
    chip: 'StampS3 (ESP32-S3FN8, 8MB flash)',
  },
  {
    id: 'kincony-mt4-motor-controller',
    group: 'curtains-locks-security',
    maker: 'HANGZHOU KinCony Electronics Co., Ltd, Hangzhou',
    chip: 'ESP32-S3-WROOM-1 (N16R8)',
  },
  {
    id: 'm5stack-poe-cam-w',
    group: 'curtains-locks-security',
    maker: 'M5Stack Technology Co., Ltd, Shenzhen',
    chip: 'ESP32-D0WDQ6-V3 + W5500',
  },
  {
    id: 'corunsmart-smart-door-lock',
    group: 'curtains-locks-security',
    maker: 'Shenzhen Corunsmart Co., Ltd, Shenzhen',
    chip: 'ESP32 / ESP32-C3 / ESP32-C2 modules (firmware customization offered)',
  },
  {
    id: 'espressif-thread-zigbee-gateway',
    group: 'hubs-gateways',
    maker: 'Espressif Systems (Shanghai) Co., Ltd',
    chip: 'ESP32-S3-WROOM-1 + ESP32-H2-MINI-1',
  },
  {
    id: 'kincony-kc868-agv3-ir-rf',
    group: 'hubs-gateways',
    maker: 'HANGZHOU KinCony Electronics Co., Ltd, Hangzhou',
    chip: 'ESP32-S3-WROOM-1U (N16R8)',
  },
  {
    id: 'seeed-xiao-ir-mate',
    group: 'hubs-gateways',
    maker: 'Seeed Technology (Seeed Studio), Shenzhen',
    chip: 'Seeed Studio XIAO ESP32-C3',
  },
  {
    id: 'espressif-esp32-s3-box-3',
    group: 'desk',
    maker: 'Espressif Systems (Shanghai) Co., Ltd',
    chip: 'ESP32-S3-WROOM-1',
  },
  {
    id: 'm5stack-dial',
    group: 'desk',
    maker: 'M5Stack Technology Co., Ltd, Shenzhen',
    chip: 'Stamp-S3 (ESP32-S3FN8)',
  },
] as const

export type HardwareCaseId = (typeof HARDWARE_CASES)[number]['id']

export type HardwareCaseCopy = Record<HardwareCaseId, { name: string; summary: string }>

const ZH_MAKERS: Record<string, string> = {
  'Waveshare (微雪电子), Shenzhen': '微雪电子 Waveshare，深圳',
  'Seeed Technology (Seeed Studio), Shenzhen': 'Seeed Studio，深圳',
  'M5Stack Technology Co., Ltd, Shenzhen': 'M5Stack，深圳',
  'HANGZHOU KinCony Electronics Co., Ltd, Hangzhou': 'KinCony，杭州',
  'Shenzhen Corunsmart Co., Ltd, Shenzhen': 'Corunsmart，深圳',
  'Espressif Systems (Shanghai) Co., Ltd': '乐鑫 Espressif，上海',
}

export function formatCaseMaker(maker: string, lang: 'en' | 'zh'): string {
  return lang === 'zh' ? (ZH_MAKERS[maker] ?? maker) : maker
}
