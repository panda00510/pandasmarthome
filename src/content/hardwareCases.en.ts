import type { HardwareCaseCopy } from './hardwareCases'

/** Section label shown above the ESP32 example card lists on /products/. */
export const hardwareCaseHeading = 'ESP32 hardware examples'

/** English names and summaries for the /products/ example cards. Keep ids in sync with hardwareCases.zh.ts. */
export const hardwareCaseCopy = {
  'waveshare-esp32-p4-86-panel': {
    name: 'Waveshare ESP32-P4 Smart 86 Panel (Ethernet, RS485, relays)',
    summary:
      '86-type wall-box touch panel with a 4-inch 720×720 five-point touch LCD, two optocoupler-isolated relays (up to 10A 250V AC or 10A 30V DC), RJ45 Ethernet and isolated RS485, plus on-board audio (ES8311 codec, ES7210 echo cancellation) for AI voice interaction.',
  },
  'waveshare-esp32-s3-relay-6ch': {
    name: 'Waveshare ESP32-S3-Relay-6CH',
    summary:
      'DIN-rail 6-channel Wi-Fi relay module rated up to 10A 250V AC or 10A 30V DC per channel. Includes isolated RS485, 7–36V DC terminal supply, USB Type-C, buzzer, RGB LED and a Pico-compatible header.',
  },
  'seeed-mr60bha2-mmwave': {
    name: 'Seeed XIAO 60GHz mmWave Sensor MR60BHA2',
    summary:
      '60GHz mmWave kit pre-flashed with ESPHome for Home Assistant, detecting static presence up to 6 m and single-person breathing and heartbeat at 1.5 m when stationary. Includes a BH1750 light sensor, WS2812 RGB LED and Grove connector.',
  },
  'm5stack-air-quality': {
    name: 'M5Stack Air Quality (K131)',
    summary:
      'Indoor air-quality monitor with SEN55 and SCD40 sensors measuring PM1.0, PM2.5, PM4, PM10, temperature, humidity, VOC and CO₂. Features a 1.54-inch 200×200 E-Ink screen, built-in 600 mAh battery with RTC timer wake-up, and a Grove port.',
  },
  'kincony-mt4-motor-controller': {
    name: 'KinCony MT4 ESP32-S3 4-channel DC motor controller',
    summary:
      'DIN-rail 4-channel DC motor controller with L298N drivers (forward, reverse and stop, up to 2A per channel) for motorised curtains, electric valves and linear actuators. Includes RS485, 433MHz RF and IR receivers, 1-Wire, I²C, Wi-Fi, Bluetooth and a Tuya Wi-Fi module.',
  },
  'm5stack-poe-cam-w': {
    name: 'M5Stack Unit PoE CAM-W v1.1 (U121-B-V11)',
    summary:
      'Programmable PoE (IEEE 802.3 AF, max 6W) and Wi-Fi camera for smart-home monitoring and Home Assistant setups. Uses a 3MP OV3660 sensor (60° FOV) with 16MB flash, 8MB PSRAM, RJ45 Ethernet (W5500), a Grove port and a mounting clip.',
  },
  'corunsmart-smart-door-lock': {
    name: 'Corunsmart Smart Door Lock range (Smart WIFI Fingerprint Password Door Lock)',
    summary:
      'Smart door lock range offering Wi-Fi fingerprint and password models. Firmware can be customised on ESP32, ESP32-C3 or ESP32-C2 series modules.',
  },
  'espressif-thread-zigbee-gateway': {
    name: 'Espressif ESP Thread Border Router / Zigbee Gateway board',
    summary:
      'Dual-chip Thread 1.3 border router and Zigbee gateway board (ESP32-S3 host + ESP32-H2 802.15.4 radio) with Matter support. Provides bi-directional IPv6, multicast forwarding, NAT64 and a Web GUI, and accepts Ethernet, HMI or voice-control daughter boards.',
  },
  'kincony-kc868-agv3-ir-rf': {
    name: 'KinCony KC868-AGv3 ESP32-S3 Smart IR RF Controller',
    summary:
      'IR and 433MHz RF controller with a built-in IR receiver, 3 GPIO IR transmit channels plus 2 IR extension ports, 433MHz transceiver, buzzer and 18 free GPIO. Supports ESPHome, Arduino IDE, MicroPython, ESP-IDF and KinCony KCS v3 with MQTT Home Assistant auto-discovery.',
  },
  'seeed-xiao-ir-mate': {
    name: 'Seeed XIAO Smart IR Mate',
    summary:
      'Compact 2.4GHz Wi-Fi and BLE infrared hub for Home Assistant (65 mm diameter, 19 mm high, USB-C powered), pre-flashed with ESPHome. Packs 3 high-power IR LEDs, an IR receiver learning up to 10 commands, a touch sensor, vibration motor and status LED.',
  },
  'espressif-esp32-s3-box-3': {
    name: 'Espressif ESP32-S3-BOX-3',
    summary:
      'Desk touch and voice unit built on an ESP32-S3-WROOM-1 module (2.4GHz Wi-Fi, Bluetooth 5 LE and AI acceleration) with 16MB quad flash and 16MB octal PSRAM. Features a 2.4-inch 320×240 SPI touch screen, dual digital microphones, and dock/bracket accessories for stand mounting and expansion.',
  },
  'm5stack-dial': {
    name: 'M5Stack Dial (K130)',
    summary:
      'Rotary dial controller with a 1.28-inch round touch TFT, rotary encoder, RFID module, RTC, buzzer and screen button for smart-home control, IoT and access control. Accepts 6–36V DC or a lithium battery, with PORT.A / PORT.B for I²C and GPIO.',
  },
} satisfies HardwareCaseCopy
