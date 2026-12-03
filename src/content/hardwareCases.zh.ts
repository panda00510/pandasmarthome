import type { HardwareCaseCopy } from './hardwareCases'

/** Section label shown above the ESP32 example card lists on /zh/products/. */
export const hardwareCaseHeading = 'ESP32 硬件示例'

/** Chinese names and summaries for the /zh/products/ example cards. Keep ids in sync with hardwareCases.en.ts. */
export const hardwareCaseCopy = {
  'waveshare-esp32-p4-86-panel': {
    name: 'Waveshare ESP32-P4 智能 86 盒（网口 / RS485 / 继电器版）',
    summary:
      '86 型墙盒触控面板，配备 4 英寸 720×720 五点触控屏、两路光耦隔离继电器（最高 10A 250V AC 或 10A 30V DC）、RJ45 网口与隔离 RS485，并板载 ES8311 / ES7210 音频电路，支持 AI 语音交互。',
  },
  'waveshare-esp32-s3-relay-6ch': {
    name: 'Waveshare ESP32-S3 工业级 6 路 WiFi 网络继电器模块',
    summary:
      '导轨安装 6 路 Wi-Fi 继电器模块，每路额定 10A 250V AC 或 10A 30V DC。配备隔离 RS485、7–36V DC 端子供电、USB Type-C、蜂鸣器、RGB 灯及 Pico 兼容接口。',
  },
  'seeed-mr60bha2-mmwave': {
    name: 'Seeed XIAO 60GHz 毫米波人体呼吸心跳传感器 MR60BHA2',
    summary:
      '预刷 ESPHome 固件的 60GHz 毫米波套件，可接入 Home Assistant，支持最远 6 米静态存在检测及 1.5 米单人呼吸心跳监测（设备静止时）。另配备 BH1750 光照传感器、WS2812 RGB 灯与 Grove 接口。',
  },
  'm5stack-air-quality': {
    name: 'M5Stack 空气质量监测器 Air Quality (K131)',
    summary:
      '室内空气质量监测器，搭载 SEN55 与 SCD40 传感器，可监测 PM1.0、PM2.5、PM4、PM10、温湿度、VOC 与 CO₂。配备 1.54 英寸 200×200 墨水屏、支持 RTC 定时唤醒的 600 mAh 内置电池及 Grove 接口。',
  },
  'kincony-mt4-motor-controller': {
    name: 'KinCony MT4 ESP32-S3 四路直流电机控制器',
    summary:
      '导轨安装四路直流电机控制器，内置 4 路 L298N 驱动（正转、反转、停止，每路最高 2A），适用于电动窗帘、电动阀门与直线推杆。另配备 RS485、433MHz 射频与红外接收、1-Wire、I²C、Wi-Fi、蓝牙及涂鸦 Wi-Fi 模块。',
  },
  'm5stack-poe-cam-w': {
    name: 'M5Stack Unit PoE CAM-W v1.1 PoE 网络摄像头单元',
    summary:
      '可编程 PoE（IEEE 802.3 AF，最大 6W）与 Wi-Fi 摄像头单元，可用于智能家居监控及接入 Home Assistant。采用 300 万像素 OV3660 传感器（60° 视场角）、16MB Flash 与 8MB PSRAM，配备 RJ45 网口（W5500）、Grove 接口与安装夹。',
  },
  'corunsmart-smart-door-lock': {
    name: 'Corunsmart 智能门锁系列（WIFI 指纹密码门锁）',
    summary:
      '智能门锁系列，提供 Wi-Fi 指纹及指纹密码开锁型号。支持在 ESP32、ESP32-C3 或 ESP32-C2 系列模组上定制固件。',
  },
  'espressif-thread-zigbee-gateway': {
    name: '乐鑫 ESP Thread Border Router / Zigbee Gateway 开发板',
    summary:
      '双芯片 Thread 1.3 边界路由器与 Zigbee 网关开发板（ESP32-S3 主控 + ESP32-H2 802.15.4 射频），支持 Matter。提供双向 IPv6、组播转发、NAT64 与 Web 配置界面，并可扩展以太网、HMI 与语音控制子板。',
  },
  'kincony-kc868-agv3-ir-rf': {
    name: 'KinCony KC868-AGv3 ESP32-S3 红外/射频智能控制器',
    summary:
      '红外与 433MHz 射频控制器，内置红外接收、3 路 GPIO 红外发射与 2 个独立红外扩展口，配备 433MHz 收发、蜂鸣器及 18 个空闲 GPIO。支持 ESPHome、Arduino IDE、MicroPython、ESP-IDF 及 KinCony KCS v3（可通过 MQTT 自动发现接入 Home Assistant）。',
  },
  'seeed-xiao-ir-mate': {
    name: 'Seeed XIAO Smart IR Mate 智能红外遥控中枢',
    summary:
      '紧凑型 2.4GHz Wi-Fi / 蓝牙红外中枢（直径 65 mm、高 19 mm、USB-C 供电），预刷 ESPHome 可接入 Home Assistant。内置 3 颗大功率红外发射管与 1 个红外接收头（可学习最多 10 条指令），并带触摸传感器、振动马达与状态灯。',
  },
  'espressif-esp32-s3-box-3': {
    name: '乐鑫 ESP32-S3-BOX-3 桌面 AI 语音交互开发套件',
    summary:
      '桌面触控与语音套件，基于 ESP32-S3-WROOM-1 模组（2.4GHz Wi-Fi、蓝牙 5 LE 及 AI 加速），配备 16MB Quad Flash 与 16MB Octal PSRAM。自带 2.4 英寸 320×240 SPI 触摸屏与双数字麦克风，可通过底座和支架桌面摆放并扩展接口。',
  },
  'm5stack-dial': {
    name: 'M5Stack Dial 旋钮触摸屏控制器 (K130)',
    summary:
      '旋钮式触摸控制器，集成 1.28 英寸圆形 TFT 屏、旋转编码器、RFID 检测模块、RTC、蜂鸣器与屏幕按键，适用于智能家居控制、物联网与门禁场景。支持 6–36V DC 或锂电池供电，并引出 PORT.A / PORT.B（I²C 与 GPIO）接口。',
  },
} satisfies HardwareCaseCopy
