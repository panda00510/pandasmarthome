import type { HardwareCaseCopy } from './hardwareCases'

/** English names and summaries for the /products/ example cards. Keep ids in sync with hardwareCases.zh.ts. */
export const hardwareCaseCopy = {
  'waveshare-esp32-p4-86-panel': {
    name: 'Waveshare ESP32-P4 Smart 86 Panel (Ethernet, RS485, relays)',
    summary:
      'Wall-box (86-type) touch panel with a 4-inch 720×720 five-point touch LCD, two optocoupler-isolated relays (up to 10A 250V AC or 10A 30V DC), RJ45 Ethernet and isolated RS485. The page also lists on-board audio (ES8311 codec, ES7210 echo cancellation) for AI voice interaction.',
  },
  'waveshare-esp32-s3-relay-6ch': {
    name: 'Waveshare ESP32-S3-Relay-6CH',
    summary:
      'DIN-rail 6-channel Wi-Fi relay module; each relay is rated up to 10A 250V AC or 10A 30V DC. Isolated RS485, 7–36V DC terminal supply, USB Type-C, buzzer, RGB LED and a Pico-compatible header.',
  },
  'seeed-mr60bha2-mmwave': {
    name: 'Seeed XIAO 60GHz mmWave Sensor MR60BHA2',
    summary:
      '60GHz mmWave kit pre-flashed with ESPHome for Home Assistant. Static presence detection up to 6 m; breathing and heartbeat detection for one person at 1.5 m (device stationary). Includes a BH1750 light sensor, a WS2812 RGB LED and a Grove connector.',
  },
  'm5stack-air-quality': {
    name: 'M5Stack Air Quality (K131)',
    summary:
      'Indoor air-quality monitor with SEN55 and SCD40 sensors (PM1.0 / PM2.5 / PM4 / PM10, temperature, humidity, VOC, CO₂), a 1.54-inch 200×200 E-Ink screen, a built-in 600 mAh battery with RTC timer wake-up and a Grove interface.',
  },
  'kincony-mt4-motor-controller': {
    name: 'KinCony MT4 ESP32-S3 4-channel DC motor controller',
    summary:
      'DIN-rail controller with four L298N DC-motor drivers (forward / reverse / stop, up to 2A per channel); the page lists motorized curtains, electric valves and linear actuators as applications. Also has RS485, 433MHz RF and IR receivers, 1-Wire, I²C, Wi-Fi, Bluetooth and a Tuya Wi-Fi module.',
  },
  'm5stack-poe-cam-w': {
    name: 'M5Stack Unit PoE CAM-W v1.1 (U121-B-V11)',
    summary:
      'Programmable PoE (IEEE 802.3 AF, max 6W) and Wi-Fi camera with a 3MP OV3660 sensor (60° FOV), 16MB flash and 8MB PSRAM, RJ45 Ethernet (W5500), a Grove port and a mounting clip. The page lists a Home Assistant tutorial and smart-home monitoring as an application.',
  },
  'corunsmart-smart-door-lock': {
    name: 'Corunsmart Smart Door Lock range (Smart WIFI Fingerprint Password Door Lock)',
    summary:
      'Smart door lock product page of a Shenzhen smart-home manufacturer. It lists Wi-Fi fingerprint/password and fingerprint models and states "Support Firmware customization (ESP32 / ESP32 C3 8685 / ESP32 C2 8684 series modules)". Category page, no detailed lock specs on it.',
  },
  'espressif-thread-zigbee-gateway': {
    name: 'Espressif ESP Thread Border Router / Zigbee Gateway board',
    summary:
      'Dual-chip board (ESP32-S3 host + ESP32-H2 802.15.4 radio) for a Thread 1.3 border router and Zigbee gateway, supporting Matter. Page lists bi-directional IPv6, multicast forwarding, NAT64 and a Web GUI; Ethernet, HMI and voice-control daughter boards can be added.',
  },
  'kincony-kc868-agv3-ir-rf': {
    name: 'KinCony KC868-AGv3 ESP32-S3 Smart IR RF Controller',
    summary:
      'IR and 433MHz RF controller: built-in IR receiver, IR sending on 3 GPIO channels plus 2 independent IR extension ports, 433MHz receiver and sender, buzzer and 18 free GPIO. Supports ESPHome, Arduino IDE, MicroPython, ESP-IDF and KinCony KCS v3 with MQTT Home Assistant auto-discovery.',
  },
  'seeed-xiao-ir-mate': {
    name: 'Seeed XIAO Smart IR Mate',
    summary:
      'Compact Wi-Fi 2.4GHz / BLE infrared hub for Home Assistant (65 mm diameter, 19 mm high, USB-C powered), pre-flashed with ESPHome. 3 high-power IR LEDs and 1 IR receiver, learns up to 10 IR commands; touch sensor, vibration motor and status LED.',
  },
  'espressif-esp32-s3-box-3': {
    name: 'Espressif ESP32-S3-BOX-3',
    summary:
      'Desk unit with a 2.4-inch 320×240 SPI touch screen, two digital microphones and 16MB quad flash / 16MB octal PSRAM, on an ESP32-S3-WROOM-1 module (2.4GHz Wi-Fi + Bluetooth 5 LE, AI acceleration). Dock and bracket accessories add stand mounting and expansion headers.',
  },
  'm5stack-dial': {
    name: 'M5Stack Dial (K130)',
    summary:
      'Embedded board with a 1.28-inch round touch TFT, a rotary encoder, RFID detection module, RTC, buzzer and screen button; 6–36V DC input plus a lithium-battery interface; PORT.A / PORT.B for I²C and GPIO. The page lists smart home control, IoT projects and access control as applications.',
  },
} satisfies HardwareCaseCopy
