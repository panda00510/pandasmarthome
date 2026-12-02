import type { HardwareCaseCopy } from './hardwareCases'

/** Chinese names and summaries for the /zh/products/ example cards. Keep ids in sync with hardwareCases.en.ts. */
export const hardwareCaseCopy = {
  'waveshare-esp32-p4-86-panel': {
    name: 'Waveshare ESP32-P4 智能 86 盒（网口 / RS485 / 继电器版）',
    summary:
      '4 英寸 720×720 五点触控屏的 86 型墙盒面板，带两路光耦隔离继电器（≤10A 250V AC 或 ≤10A 30V DC）、RJ45 网口和隔离 RS485；页面还写明板载 ES8311 / ES7210 音频电路，支持 AI 语音交互。',
  },
  'waveshare-esp32-s3-relay-6ch': {
    name: 'Waveshare ESP32-S3 工业级 6 路 WiFi 网络继电器模块',
    summary:
      '导轨式 6 路 WiFi 继电器模块，每路允许 ≤10A 250V AC 或 ≤10A 30V DC；带隔离 RS485、7~36V 宽压接线端子供电、USB Type-C、蜂鸣器、RGB 灯和 Pico 兼容接口。',
  },
  'seeed-mr60bha2-mmwave': {
    name: 'Seeed XIAO 60GHz 毫米波人体呼吸心跳传感器 MR60BHA2',
    summary:
      '预装 ESPHome 固件、可接入 Home Assistant 的 60GHz 毫米波套件：静态人体存在检测最远 6 米，单人呼吸心跳检测 1.5 米（设备静止时）；带 BH1750 光照传感器、WS2812 RGB 灯和 Grove 接口。',
  },
  'm5stack-air-quality': {
    name: 'M5Stack 空气质量监测器 Air Quality (K131)',
    summary:
      '搭载 SEN55 与 SCD40 传感器（PM1.0/2.5/4/10、温湿度、VOC、CO₂）的室内空气质量监测器，带 1.54 英寸 200×200 墨水屏、600 mAh 内置电池（RTC 定时唤醒）和 Grove 接口。',
  },
  'kincony-mt4-motor-controller': {
    name: 'KinCony MT4 ESP32-S3 四路直流电机控制器',
    summary:
      '导轨式四路直流电机控制器，4 路 L298N 驱动（正转/反转/停止，每路最大 2A）；页面列出电动窗帘、电动阀门、直线推杆等用途。另有 RS485、433MHz RF 和红外接收、1-Wire、I²C、WiFi、蓝牙及涂鸦 WiFi 模块。',
  },
  'm5stack-poe-cam-w': {
    name: 'M5Stack Unit PoE CAM-W v1.1 PoE 网络摄像头单元',
    summary:
      '可编程的 PoE（IEEE 802.3 AF，最大 6W）+ Wi-Fi 摄像头单元，300 万像素 OV3660 镜头（视场角 60°），16MB Flash、8MB PSRAM，带 RJ45 网口（W5500）、Grove 接口和安装夹；页面提供 Home Assistant 教程，应用场景含智能家居监控。',
  },
  'corunsmart-smart-door-lock': {
    name: 'Corunsmart 智能门锁系列（WIFI 指纹密码门锁）',
    summary:
      '深圳智能家居厂商的智能门锁产品页，列有 WIFI 指纹密码门锁等指纹门锁型号，并注明支持固件定制（ESP32 / ESP32-C3 / ESP32-C2 系列模块）。该页是品类页，没有详细的门锁参数。',
  },
  'espressif-thread-zigbee-gateway': {
    name: '乐鑫 ESP Thread Border Router / Zigbee Gateway 开发板',
    summary:
      '双芯片开发板（ESP32-S3 主机 + ESP32-H2 802.15.4 射频），用于 Thread 1.3 边界路由器和 Zigbee 网关，支持 Matter；页面写明双向 IPv6、组播转发、NAT64 与 Web 配置界面，可加装以太网、HMI 和语音控制子板。',
  },
  'kincony-kc868-agv3-ir-rf': {
    name: 'KinCony KC868-AGv3 ESP32-S3 红外/射频智能控制器',
    summary:
      '红外 + 433MHz 射频控制器：内置红外接收，3 路 GPIO 红外发射加 2 个独立红外扩展口，433MHz 收发，蜂鸣器，18 个空闲 GPIO；支持 ESPHome、Arduino IDE、MicroPython、ESP-IDF 及 KinCony KCS v3（MQTT 自动发现接入 Home Assistant）。',
  },
  'seeed-xiao-ir-mate': {
    name: 'Seeed XIAO Smart IR Mate 智能红外遥控中枢',
    summary:
      '面向 Home Assistant 的紧凑型 Wi-Fi 2.4GHz / BLE 红外中枢（直径 65mm、高 19mm、USB-C 供电），预装 ESPHome；3 颗大功率红外灯加 1 个红外接收头，可学习最多 10 条红外指令；带触摸、振动马达和状态灯。',
  },
  'espressif-esp32-s3-box-3': {
    name: '乐鑫 ESP32-S3-BOX-3 桌面 AI 语音交互开发套件',
    summary:
      '带 2.4 英寸 320×240 触摸屏、双数字麦克风、16MB Quad Flash / 16MB Octal PSRAM 的桌面设备，基于 ESP32-S3-WROOM-1 模组（2.4GHz Wi-Fi + 蓝牙 5 LE，支持 AI 加速）；配套底座和支架可作桌面放置并扩展接口。',
  },
  'm5stack-dial': {
    name: 'M5Stack Dial 旋钮触摸屏控制器 (K130)',
    summary:
      '1.28 英寸圆形 TFT 触摸屏 + 旋转编码器的嵌入式开发板，带 RFID 检测模块、RTC、蜂鸣器和屏幕按键；支持 6~36V DC 宽压输入及锂电池接口，预留 PORT.A / PORT.B（I²C 与 GPIO）；页面列出智能家居控制、物联网项目、门禁等应用。',
  },
} satisfies HardwareCaseCopy
