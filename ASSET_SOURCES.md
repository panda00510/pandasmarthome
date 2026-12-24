# Asset sources & licences

Every asset used by this site is stored **inside the repository**. Nothing is
hot-linked from a third-party server at runtime.

Machine-readable provenance for the photographs lives in
[`src/assets/photos/_credits.json`](src/assets/photos/_credits.json), which was
written directly from the Wikimedia Commons API at download time.

---

## 1. Illustrative Architectural Visualizations & Photography

All interior images on the site are **illustrative architectural visualizations** created specifically for this site. **None is a photograph of a Panda Smart Home installation or a client project**, and every use carries an explicit `Illustrative` / `示意图` label plus the footer disclaimer.

### 1a. Original Illustrative Architectural Visualizations (in use)

Created specifically for the site's Tropical Monograph design system and served as self-hosted responsive WebP sets (`src/assets/photos/<name>-<width>.webp`):

| Files | Where used | Notes |
| --- | --- | --- |
| `hero-morning-*.webp`, `hero-holiday-*.webp`, `hero-movie-*.webp`, `hero-away-*.webp` | Smart home pages and the installed-devices cards on /smart-home/ (the home page hero used them until 2026-12-22) | Illustrative architectural interior visualizations (Good morning, Christmas holiday evening, Movie night, Away); 16:9 |
| `home-bto-*.webp` | Home types: BTO & new keys; Products sensors card | Illustrative Singapore BTO living room interior; 16:9 |
| `home-hdb-*.webp` | Home types: HDB resale | Illustrative renovated HDB living & dining interior; 16:9 |
| `home-condo-*.webp` | Home types: condominiums | Illustrative Singapore condo living & balcony interior; 16:9 |
| `home-landed-*.webp` | Home types: landed & larger homes | Illustrative tropical-modernist landed living atrium; 16:9 |
| `bedroom-lighting-{640,960}.webp` | "Get in touch" contact section | Illustrative Singapore master bedroom evening lighting; 16:9 |

### 1a-2. Product screenshots with sample data (in use, since 2026-12-24)

Real screens of our own software, captured on our own machines from the product code with **sample data only** (no client names, sites, bookings or network details), then placed in a plain device frame. Every use carries the caption `Real product screen · sample data` / `产品真实界面 · 示例数据` and a fine-print line on the page.

| Files | Where used | How it was made |
| --- | --- | --- |
| `hero-panda-control-{480,800,1200}.webp` | /room-control/ hero | Panda Control (`av-control` repo) `/tablet` page in its venue theme, using the layout of a delivered function-hall site with the client's name, logo and network details removed and every device in simulated (mock) mode; tablet frame drawn for this site; 16:9 |
| `hero-signage-{480,800,1200}.webp` | /signage/ hero | Panda Signage (`pandasignage` repo) web player paired to a local test server: a sample coffee shop menu task on a 1920×1080 screen and the built-in "Meeting Room Door Sign" preset with sample meetings; frames drawn for this site; 4:3 |
| `hero-ai-booking-{480,800,1200}.webp` | /ai-booking/ hero | Shop inbox page of the WhatsApp booking dashboard (`wa-booking` repo), fed a sample conversation; the bot messages use the product's own reply wording; phone frame drawn for this site; 3:4 |
| `hero-panda-control-zh-*`, `hero-signage-zh-*`, `hero-ai-booking-zh-*` (480, 800, 1200) | The same heroes on the Chinese pages, and the Chinese share cards | Same captures with each product switched to Chinese: the Panda Control tablet in Chinese (simulated devices), the Panda Signage menu and door sign with Chinese sample text (the door sign's built-in "会议进行中" status shows), and the WhatsApp booking inbox with the bot's own Chinese replies |

### 1a-2b. Playable home page (since 2026-12-24)

The home page's first screen is a 3D function hall drawn in the browser with three.js (MIT licence, bundled from npm) by `src/demo/hall.js`, written for this site. The LED slides, sponsor names, programme and room are made up; the tablet beside it copies the layout and wording of Panda Control's venue theme and shows sample data. The signage section below it is drawn in HTML. The booking chat demo now sits on the AI booking page and the HDB flat demo (our own 3D showroom) on the smart home page.

| Files | Where used | How it was made |
| --- | --- | --- |
| `play-hall-{960,1600}.webp`, `play-hall-phone-780.webp` | Home page hero, shown until the 3D view is ready | Still frames of the same 3D hall (`src/demo/hall.js`) rendered in a headless browser at 1600×888 and 780×480 |
| `src/demo/tex/oak.webp`, `plaster_n.webp`, `fabric_n.webp`, `fabric_r.webp` | Stage floor, walls and fabric panels of the 3D hall | Copies of the showroom's CC0 `oak`, `plaster` and `fabric` texture sets (section 6); `plaster_n` re-encoded as WebP quality 80 on 2026-12-24 |

### 1a-3. Generated photographs (record kept)

| Files | Where used | Notes |
| --- | --- | --- |
| `hero-meeting-room-{480,800,1200}.webp` | Home page hero on 2026-12-24 only; unused since the playable home page | AI-generated illustrative photograph of a meeting room, added by the 2026-12-24 redesign; not a client installation; labelled `Illustration` / `示意图` |
| earlier `hero-signage-*`, `hero-ai-booking-*` | /signage/ and /ai-booking/ heroes on 2026-12-24 morning only | AI-generated illustrative photographs (office lobby, phone on a counter). Replaced the same day by the product screenshots above under the same file names |

### 1b. Retired third-party stock photographs (record kept)

Previously used Pexels stock photographs (`hero-living`, prior `home-{bto,hdb,condo,landed}`) and Wikimedia Commons `bedroom-lighting.jpg` (SPL Interiors1, CC BY 4.0) were replaced on 2026-11-23 by the unified illustrative architectural visualizations above. Earlier retired Wikimedia provenance also stays in [`src/assets/photos/_credits.json`](src/assets/photos/_credits.json).

### 1c. Retired photographs (record kept, files removed from the site)

Replaced on 2026-11-08 by the Pexels photographs above. Their provenance stays
in [`src/assets/photos/_credits.json`](src/assets/photos/_credits.json).

| Former file | Former use | Author | Licence | Source page |
| --- | --- | --- | --- | --- |
| `living-room.jpg` | Hero | Shixart1985 | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg) |
| `sg-hdb-punggol.jpg` | BTO | Deoma12 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Solar_Panels_on_Punggol_HDB_flats.jpg) |
| `sg-hdb-segar.jpg` | HDB resale | Teojincheng | CC0 1.0 | [Commons](https://commons.wikimedia.org/wiki/File:HDB_flats_and_canal_near_Segar_LRT_station._Singapore.jpg) |
| `sg-condo-marina.jpg` | Condominiums | William Cho | CC BY-SA 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:The_Sail_@_Marina_Bay,_Singapore.jpg) |
| `sg-landed.jpg` | Landed homes | Osucheok | Public domain | [Commons](https://commons.wikimedia.org/wiki/File:YewLianPark1.jpg) |
| `bedroom-curtains.jpg` | How it works | Shixart1985 | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Cozy_modern_bedroom_with_plush_pillows_and_elegant_drapes_in_bright_daylight.jpg) |

---

## 2. Third-party brand assets

No standalone third-party brand logos are used anywhere on the site (compatibility
lists remain plain text only). Twelve maker product photographs in the example
cards on `/products/` are stored in the repository and naturally include the
manufacturer markings printed on the physical hardware itself; see below.

### Why brand logos are not used

The compatibility section lists device manufacturers as **plain text labels
only**. Logo licensing for those brands is not established, and text labels
avoid any implication of an official partnership. The site carries this
statement in both languages, in the compatibility section and the footer:

> Panda Smart integrates compatible third-party products through supported
> connection methods. Product names and trademarks
> belong to their respective owners. Compatibility does not imply official
> partnership or endorsement.

### Product photographs on `/products/`

Twelve maker product shots, shown inside the matching device group. They are
not SmartPanda installations. The page does not caption them or link to the
source. Each file was downloaded from the maker's CDN and stored as WebP.
Reuse permission was not separately verified.

| File | What it shows | Image | Page |
| --- | --- | --- | --- |
| `src/assets/cases/01-waveshare-esp32-p4-86-panel.webp` | Waveshare ESP32-P4 Smart 86 Panel | [JPEG](https://www.waveshare.net/photo/development-board/ESP32-P4-86-Panel-ETH-2RO/ESP32-P4-86-Panel-ETH-2RO-6.jpg) | [Waveshare](https://www.waveshare.net/shop/ESP32-P4-86-Panel-ETH-2RO.htm) |
| `src/assets/cases/02-waveshare-esp32-s3-relay-6ch.webp` | Waveshare ESP32-S3-Relay-6CH | [JPEG](https://www.waveshare.net/photo/accBoard/ESP32-S3-Relay-6CH/ESP32-S3-Relay-6CH-1.jpg) | [Waveshare](https://www.waveshare.net/shop/ESP32-S3-Relay-6CH.htm) |
| `src/assets/cases/03-seeed-mr60bha2-mmwave.webp` | Seeed XIAO MR60BHA2 | [JPEG](https://files.seeedstudio.com/wiki/mmwave-for-xiao/mr60/mr60bha2.jpg) | [Seeed Studio](https://www.seeedstudio.com/MR60BHA2-60GHz-mmWave-Sensor-Breathing-and-Heartbeat-Module-p-5945.html) |
| `src/assets/cases/04-m5stack-air-quality.webp` | M5Stack Air Quality (K131) | [WebP](https://static-cdn.m5stack.com/resource/docs/products/core/AirQ/img-7286a3f4-b08e-4410-85e5-119b69532629.webp) | [M5Stack](https://docs.m5stack.com/en/core/Air_Quality) |
| `src/assets/cases/05-kincony-mt4-motor-controller.webp` | KinCony MT4 | [JPEG](https://www.kincony.com/images/MT4/MT4-1.jpg) | [KinCony](https://www.kincony.com/mt4-esp32-s3-4-channel-dc-motor-controller.html) |
| `src/assets/cases/06-m5stack-poe-cam-w.webp` | M5Stack Unit PoE CAM-W v1.1 | [WebP](https://m5stack.oss-cn-shenzhen.aliyuncs.com/resource/docs/products/unit/M5PoECAM-W%20V1.1/7.webp) | [M5Stack](https://docs.m5stack.com/en/unit/Unit_PoE_CAM-W_v1.1) |
| `src/assets/cases/07-corunsmart-smart-door-lock.webp` | Corunsmart smart door lock | [PNG](https://ecdn6-nc.globalso.com/upload/p/4954/image_other/2026-03/smart-door-lock-esp32.png) | [Corunsmart](https://www.corunsmart.com/smart-door-lock/) |
| `src/assets/cases/08-espressif-thread-zigbee-gateway.webp` | Espressif Thread / Zigbee gateway board | [PNG](https://www.espressif.com/sites/default/files/dev-board/ESP%20Thread%20Border%20Router%20%3A%20%20Zigbee%20Gateway-MB_L_0.png) | [Espressif](https://www.espressif.com/en/dev-board/esp-thread-border-routerzigbee-gateway-en) |
| `src/assets/cases/09-kincony-kc868-agv3-ir-rf.webp` | KinCony KC868-AGv3 | [JPEG](https://www.kincony.com/images/KC868-AGv3/KC868-AGv3-1.jpg) | [KinCony](https://www.kincony.com/esp32s3-smart-ir-rf-controller.html) |
| `src/assets/cases/10-seeed-xiao-ir-mate.webp` | Seeed XIAO Smart IR Mate | [JPEG](https://files.seeedstudio.com/wiki/XIAO_IR_MATE/1-109990586-XIAO-Smart-IR-Mate.jpg) | [Seeed Studio](https://www.seeedstudio.com/XIAO-Smart-IR-Mate-p-6492.html) |
| `src/assets/cases/11-espressif-esp32-s3-box-3.webp` | Espressif ESP32-S3-BOX-3 | [PNG](https://raw.githubusercontent.com/espressif/esp-box/master/docs/_static/hardware_home.png) | [Espressif docs](https://docs.espressif.com/projects/esp-board-manager/en/latest/references/boards/esp32_s3_box_3.html) |
| `src/assets/cases/12-m5stack-dial.webp` | M5Stack Dial (K130) | [WebP](https://static-cdn.m5stack.com/resource/docs/products/core/M5Dial/img-25a09e85-7d7b-4f34-abab-c8fa97f55b8f.webp) | [M5Stack](https://docs.m5stack.com/en/core/Dial) |

---

## 3. Typography

| File | Family | Licence | Source |
| --- | --- | --- | --- |
| `src/assets/fonts/inter-latin.woff2` | Inter (variable, Latin subset) | [SIL Open Font License 1.1](https://openfontlicense.org/) | Google Fonts CDN build v20, downloaded and self-hosted |
| `src/assets/fonts/inter-latin-ext.woff2` | Inter (variable, Latin-Extended subset) | SIL Open Font License 1.1 | as above |

Both files are self-hosted and declared with `unicode-range`, so the
Latin-Extended subset only downloads when a page actually needs it.

**Chinese text uses system fonts by design** — PingFang SC, HarmonyOS Sans SC,
Hiragino Sans GB, Source Han Sans SC, Noto Sans SC, Microsoft YaHei. A
self-hosted Simplified Chinese webfont costs several megabytes even when
subsetted, which is the wrong trade for a marketing site. The stack is defined
once as `--font-zh` in `src/index.css`.

---

## 4. Brand mark

The panda glyph was **supplied by the site owner** as a traced vector of their
own artwork. It is not third-party stock and carries no external licence.

The geometry has exactly one home:
**`src/components/brand/pandaPath.ts`**. Everything else is generated from it
by `npm run og`:

| Output | How |
| --- | --- |
| `PandaMark.tsx` | imports the constant directly |
| `public/favicon.svg` | written from scratch by the script |
| `public/og-image.svg` | the script fills in `<path id="pandaPath">` |
| the four PNGs | rasterised from those two SVGs |

So to change the mark, edit `pandaPath.ts` and run `npm run og`. Do not
hand-edit `favicon.svg` — it is overwritten.

## 5. Other original work (created for this project)

These are original to this repository. There is no third-party licence to
observe, and they can be replaced freely.

| File | What it is |
| --- | --- |
| `public/favicon.svg` | Panda glyph on a light plate (generated — see section 4) |
| `public/og-image.svg` | Source artwork for the social share card |
| `public/og-image.png` | 1200×630 share card, generated by `npm run og` |
| `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png` | App icons, generated by `npm run og` |
| `src/components/brand/PandaMark.tsx` | The panda glyph as a React component (see section 4) |
| `src/components/brand/Wordmark.tsx` | Brand lockup (glyph + live text) |
| `src/components/graphics/HomePanel.tsx` | The illustrative control panel in the hero — built from live DOM, not a screenshot of any real product |
| `src/components/graphics/CardArt.tsx` | Drawings on the homepage aircon, controls and energy cards (no readings or numbers) |
| `src/components/graphics/MeetingRoomFigures.tsx` | Not used on any page since 2026-12-24. Was the homepage and Panda Control hero drawing (2026-12-22 to 2026-12-24): a meeting room with a wall display, a door panel and a Panda Control tablet. Drawn for this site in its colour tokens; labelled "Illustration" on the page, not a photograph of an installation |
| `src/components/graphics/ChatArt.tsx` | Not used on any page since 2026-12-24. Was the /ai-booking/ hero drawing (2026-12-23 to 2026-12-24): a text-free WhatsApp-style booking chat. Drawn for this site in its colour tokens; labelled "Illustration" on the page, not a screenshot of a client's chat |
| `src/assets/photos/showroom-{home,living,movie,sleep,away}-*.webp`, `showroom-door-*.webp` | Stills of our own 3D showroom (`showroom/`), taken by `scripts/capture-showroom-stills.mjs`. Renders, not photographs of an installation: every use carries the "3D showroom render" label (`footer.renderTag`) |

Icons throughout the interface come from **[Lucide](https://lucide.dev)**
(`lucide-react`), [ISC licensed](https://github.com/lucide-icons/lucide/blob/main/LICENSE).

---

## 6. 3D showroom textures (`showroom/`)

PBR texture sets used by the 3D showroom (`showroom/src/assets/textures/<set>/`).
All are **CC0 1.0** (public domain dedication): free for commercial use, no
attribution required — credited here anyway. Downloaded at 1K, converted with
`sharp` to WebP (`map` colour q80, `normal` OpenGL convention q88, `rough`
greyscale q80; 1024 px plus a 512 px copy of `map`/`rough` for phones).
Sets marked *greyscale* had their colour map desaturated and flattened so the
showroom tints them per object. Originals are not stored in the repository.
The 3D scene also keeps procedural fallbacks (`showroom/src/three/textures.js`)
used if a file fails to load.

| Set | Used for | Source asset | Author | Licence | Source page | Real-world size |
| --- | --- | --- | --- | --- | --- | --- |
| `oak` | Bedroom laminate floor | Laminate Floor 02 | Charlotte Baglioni (photo), Dario Barresi (processing) | CC0 | [Poly Haven](https://polyhaven.com/a/laminate_floor_02) | 1.7 × 1.7 m |
| `oakWarm` | Master bedroom wood floor | Wood Floor | Dimitrios Savva | CC0 | [Poly Haven](https://polyhaven.com/a/wood_floor) | 1.7 × 1.7 m |
| `tiles` | Living 600×600 tiles; kitchen / bath 300×300 floor tiles (tinted) | Tiles 002 | Lennart Demes (ambientCG) | CC0 | [ambientCG](https://ambientcg.com/view?id=Tiles002) | 2.4 m (living) / 1.2 m (wet areas) |
| `wallTile` | Kitchen / bathroom wall tiles to ceiling | Tiles 036 | Lennart Demes (ambientCG) | CC0 | [ambientCG](https://ambientcg.com/view?id=Tiles036) | 1.6 × 1.6 m |
| `plaster` | Painted plaster walls (normal + roughness only) | White Stucco | Amal Kumar | CC0 | [Poly Haven](https://polyhaven.com/a/white_stucco) | 2 × 2 m |
| `fabric` | Sofa, headboard, duvet (greyscale) | Cotton Jersey | colormass (photo), Rico Cilliers (processing) | CC0 | [Poly Haven](https://polyhaven.com/a/cotton_jersey) | 0.26 × 0.26 m |
| `linen` | Bed linen, cushions, throws (greyscale) | Rough Linen | colormass (photo), Rico Cilliers (processing) | CC0 | [Poly Haven](https://polyhaven.com/a/rough_linen) | 0.27 × 0.27 m |
| `veneer` | Cabinets, TV console, tables (greyscale) | Oak Veneer 01 | Jenelle van Heerden | CC0 | [Poly Haven](https://polyhaven.com/a/oak_veneer_01) | 1.83 × 1.83 m |
| `quartz` | Kitchen worktops | Marble 012 | Lennart Demes (ambientCG) | CC0 | [ambientCG](https://ambientcg.com/view?id=Marble012) | ~1 × 1 m (no published size) |

The HDRI `studio_small_09_256.hdr` (downsampled from the 1K original) and the `sofa_03` model are Poly Haven CC0
assets recorded in `showroom/README.md`.

---

## 7. Replacing an asset

1. Drop the new file into the relevant folder under `src/assets/`.
2. Update the `import` in the component that uses it.
3. Add a row to the table above with author, licence and source URL.
4. If the photograph came from Wikimedia Commons, also update
   `src/assets/photos/_credits.json`.
5. Run `npm run build` — Vite fingerprints and emits the file automatically.

For the brand mark, edit `src/components/brand/pandaPath.ts` and run
`npm run og`; every other brand file is generated from it.
