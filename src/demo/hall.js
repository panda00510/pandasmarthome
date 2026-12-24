// 3D function hall behind the home page hero (three.js). Sample content only: the
// LED slides, sponsors and programme are made up. Loaded on demand by PlayHero.
// boot(canvas, opts) -> { apply(state), kick() }
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js'

export function boot(canvas, { reduce = false, mobile = false, copyEl = null, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = !mobile
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  RectAreaLightUniformsLib.init()

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#0b0a0c')
  scene.fog = new THREE.FogExp2('#120f0e', 0.022)
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.1
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60)

  const W = 14, D = 12, H = 4.6
  const loader = new THREE.TextureLoader()
  const tex = (url, rep, srgb) => { const t = loader.load(url, kick); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
  const std = (o) => new THREE.MeshStandardMaterial(o)
  const add = (geo, m, x, y, z, cast = true, parent = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = cast && !mobile; o.receiveShadow = !mobile; parent.add(o); return o }
  const box = (w, h, d, m, x, y, z, cast) => add(new THREE.BoxGeometry(w, h, d), m, x, y, z, cast)

  // ---------- materials
  const plasterN = tex(new URL('./tex/plaster_n.webp', import.meta.url).href, [3, 1.5])
  const fabricN = tex(new URL('./tex/fabric_n.webp', import.meta.url).href, [10, 10]), fabricR = tex(new URL('./tex/fabric_r.webp', import.meta.url).href, [10, 10])
  const oak = tex(new URL('./tex/oak.webp', import.meta.url).href, [4, 1.2], true)
  const M = {
    wall: std({ color: '#cbbfae', roughness: 0.92, normalMap: plasterN, normalScale: new THREE.Vector2(0.6, 0.6) }),
    panel: std({ color: '#5d4b3e', roughness: 0.55 }),            // walnut wainscot
    fabricWall: std({ color: '#b8a994', roughness: 0.95, normalMap: fabricN, normalScale: new THREE.Vector2(0.4, 0.4) }),
    gold: std({ color: '#c9a86a', roughness: 0.28, metalness: 0.9 }),
    ceil: std({ color: '#e9e2d6', roughness: 0.95 }),
    stageTop: std({ map: oak, color: '#6b4d36', roughness: 0.35, metalness: 0.05 }),
    black: std({ color: '#0d0d10', roughness: 0.85, normalMap: fabricN, roughnessMap: fabricR }),
    velvet: std({ color: '#141a2b', roughness: 0.75, normalMap: fabricN, normalScale: new THREE.Vector2(0.8, 0.8) }),
    cloth: std({ color: '#f4efe6', roughness: 0.9, normalMap: fabricN, normalScale: new THREE.Vector2(0.3, 0.3) }),
    plate: std({ color: '#ffffff', roughness: 0.25 }),
    charger: std({ color: '#b8935a', roughness: 0.3, metalness: 0.85 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transmission: 0, transparent: true, opacity: 0.28, metalness: 0 }),
    cushion: std({ color: '#efe6d6', roughness: 0.85, normalMap: fabricN }),
    truss: std({ color: '#a7aab0', roughness: 0.35, metalness: 0.9 }),
    fixture: std({ color: '#1a1b1f', roughness: 0.5, metalness: 0.6 }),
    leaf: std({ color: '#3f5f43', roughness: 0.9 }),
    bloom: std({ color: '#efe5ea', roughness: 0.9 }),
    bloom2: std({ color: '#c98b9a', roughness: 0.9 }),
  }

  // ---------- carpet: banquet pattern
  const cc = document.createElement('canvas'); cc.width = cc.height = 512
  const cx = cc.getContext('2d')
  cx.fillStyle = '#2c2027'; cx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 9000; i++) { cx.fillStyle = `rgba(${Math.random() < .5 ? '255,240,220' : '0,0,0'},${Math.random() * .05})`; cx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2) }
  cx.strokeStyle = 'rgba(201,168,106,.35)'; cx.lineWidth = 3
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512], [256, 256]]) { cx.beginPath(); cx.arc(x, y, 110, 0, 7); cx.stroke(); cx.beginPath(); cx.arc(x, y, 70, 0, 7); cx.stroke() }
  cx.strokeStyle = 'rgba(146,86,96,.45)'; cx.lineWidth = 6
  for (const [x, y] of [[256, 0], [0, 256], [512, 256], [256, 512]]) { cx.beginPath(); cx.moveTo(x - 50, y); cx.lineTo(x, y - 50); cx.lineTo(x + 50, y); cx.lineTo(x, y + 50); cx.closePath(); cx.stroke() }
  const ct = new THREE.CanvasTexture(cc); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(W / 2.2, D / 2.2); ct.colorSpace = THREE.SRGBColorSpace; ct.anisotropy = 8
  const floor = add(new THREE.PlaneGeometry(W, D), std({ map: ct, roughness: 0.97 }), 0, 0, 0, false); floor.rotation.x = -Math.PI / 2

  // ---------- walls: walnut wainscot, fabric panels, gold trim, sconces
  box(W, H, 0.2, M.wall, 0, H / 2, -D / 2 - 0.1, false)
  const sconces = []
  for (const s of [-1, 1]) {
    box(0.2, H, D, M.wall, s * (W / 2 + 0.1), H / 2, 0, false)
    box(0.06, 1.0, D, M.panel, s * (W / 2 - 0.03), 0.5, 0, false)
    box(0.07, 0.04, D, M.gold, s * (W / 2 - 0.035), 1.02, 0, false)
    for (let i = 0; i < 4; i++) {
      const z = -3.9 + i * 2.75
      box(0.05, 2.2, 2.0, M.fabricWall, s * (W / 2 - 0.025), 2.35, z, false)
      for (const dz of [-1.02, 1.02]) box(0.06, 2.24, 0.03, M.gold, s * (W / 2 - 0.03), 2.35, z + dz, false)
      box(0.06, 0.03, 2.04, M.gold, s * (W / 2 - 0.03), 3.46, z, false); box(0.06, 0.03, 2.04, M.gold, s * (W / 2 - 0.03), 1.24, z, false)
      if (i < 3) {   // sconce between panels
        const zz = z + 1.375
        add(new THREE.BoxGeometry(0.05, 0.3, 0.12), M.gold, s * (W / 2 - 0.05), 2.3, zz, false)
        const shade = add(new THREE.CylinderGeometry(0.09, 0.11, 0.18, 16, 1, true), std({ color: '#f3e6cf', emissive: '#ffd39a', emissiveIntensity: 0, side: THREE.DoubleSide }), s * (W / 2 - 0.16), 2.5, zz, false)
        sconces.push(shade)
      }
    }
  }
  // back wall either side of the stage: wainscot + panels
  for (const s of [-1, 1]) {
    box(2.4, 1.0, 0.06, M.panel, s * 5.6, 0.5, -D / 2 + 0.03, false)
    box(2.0, 2.2, 0.05, M.fabricWall, s * 5.6, 2.35, -D / 2 + 0.025, false)
  }

  // ---------- ceiling: tray with warm cove light, coffers, chandeliers
  const ceil = add(new THREE.PlaneGeometry(W, D), M.ceil, 0, H, 0, false); ceil.rotation.x = Math.PI / 2
  const trayW = 9.4, trayD = 7.4, trayY = H - 0.35, trayZ = 0.9
  for (const [w, d, x, z] of [[W, (D - trayD) / 2, 0, -D / 2 + (D - trayD) / 4 + trayZ / 2], [W, (D - trayD) / 2, 0, D / 2 - (D - trayD) / 4 + trayZ / 2]]) {
    const p = add(new THREE.PlaneGeometry(w, d), M.ceil, x, trayY, z, false); p.rotation.x = Math.PI / 2
  }
  for (const s of [-1, 1]) { const p = add(new THREE.PlaneGeometry((W - trayW) / 2, trayD), M.ceil, s * (trayW / 2 + (W - trayW) / 4), trayY, trayZ, false); p.rotation.x = Math.PI / 2 }
  const cove = std({ color: '#fff', emissive: '#ffcf8f', emissiveIntensity: 0 })
  for (const [w, d, x, z] of [[trayW, 0.05, 0, trayZ - trayD / 2], [trayW, 0.05, 0, trayZ + trayD / 2], [0.05, trayD, -trayW / 2, trayZ], [0.05, trayD, trayW / 2, trayZ]]) box(w, 0.04, d, cove, x, trayY + 0.02, z, false)
  // coffers inside the tray
  for (let i = 1; i < 4; i++) box(0.12, 0.1, trayD, M.ceil, -trayW / 2 + i * trayW / 4, H - 0.05, trayZ, false)
  box(trayW, 0.1, 0.12, M.ceil, 0, H - 0.05, trayZ, false)
  // downlights around the edge
  const downs = []
  for (let i = 0; i < 6; i++) for (const z of [-D / 2 + 1.1, D / 2 - 1.0]) {
    const d = add(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 16), std({ color: '#999', emissive: '#ffe1b0', emissiveIntensity: 0 }), -6 + i * 2.4, trayY - 0.01, z, false); downs.push(d)
  }
  // crystal chandeliers: rings of small faceted beads
  const chand = []
  const bead = new THREE.OctahedronGeometry(0.035, 0)
  const crystal = std({ color: '#ffffff', roughness: 0.05, metalness: 0.2, emissive: '#ffe2b8', emissiveIntensity: 0 })
  for (const [x, z] of [[-3.4, -0.6], [3.4, -0.6], [-3.4, 3.0], [3.4, 3.0]]) {
    const g = new THREE.Group(); g.position.set(x, H - 0.75, z); scene.add(g)
    const rings = mobile ? [[0.5, 22, 0], [0.32, 14, -0.18]] : [[0.55, 34, 0], [0.42, 26, -0.14], [0.28, 18, -0.28], [0.14, 10, -0.4]]
    const count = rings.reduce((a, r) => a + r[1], 0)
    const im = new THREE.InstancedMesh(bead, crystal, count); let k = 0
    const m4 = new THREE.Matrix4()
    for (const [r, n, y] of rings) for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; m4.makeTranslation(Math.cos(a) * r, y + Math.sin(i * 1.7) * 0.02, Math.sin(a) * r); im.setMatrixAt(k++, m4) }
    g.add(im)
    add(new THREE.TorusGeometry(0.56, 0.012, 6, 40), M.gold, 0, 0.04, 0, false, g).rotation.x = Math.PI / 2
    add(new THREE.CylinderGeometry(0.008, 0.008, 0.6, 6), M.gold, 0, 0.35, 0, false, g)
    const glow = new THREE.PointLight('#ffd7a0', 0, 7, 1.6); glow.position.set(0, -0.2, 0); g.add(glow)
    chand.push(glow)
  }

  // ---------- stage
  const SY = 0.5, SD = 2.8, SZ = -D / 2 + SD / 2
  box(9, SY, SD, M.stageTop, 0, SY / 2, SZ)
  // pleated skirt along the front
  const skirtG = new THREE.PlaneGeometry(9, SY, 180, 1)
  { const p = skirtG.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18) * 0.025); skirtG.computeVertexNormals() }
  add(skirtG, M.black, 0, SY / 2, SZ + SD / 2 + 0.03, false)
  box(9.02, 0.03, 0.05, M.gold, 0, SY + 0.005, SZ + SD / 2 + 0.03, false)
  // steps
  for (let i = 0; i < 2; i++) box(1.4, SY / 2 * (i + 1), 0.32, M.stageTop, 3.6, SY / 4 * (i + 1), SZ + SD / 2 + 0.5 - i * 0.32)
  // velvet backdrop with deep folds, side legs
  const drape = (w, h, folds, depth) => { const g = new THREE.PlaneGeometry(w, h, Math.max(40, folds * 10), 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x / w * folds * Math.PI * 2) * depth * (0.85 + 0.15 * (y / h + 0.5))) } g.computeVertexNormals(); return g }
  add(drape(9, H - SY, 26, 0.07), M.velvet, 0, SY + (H - SY) / 2, -D / 2 + 0.12, false)
  for (const s of [-1, 1]) add(drape(1.3, H - SY, 6, 0.09), M.velvet, s * 3.95, SY + (H - SY) / 2, SZ + 0.7, false)
  const valance = add(drape(9, 0.55, 30, 0.05), M.velvet, 0, H - 0.3, SZ + 0.75, false)
  box(9, 0.04, 0.06, M.gold, 0, H - 0.58, SZ + 0.78, false)

  // LED wall 5.6 x 3.15 with a thin pixel grid
  const LW = 5.6, LH = 3.15, LY = SY + 0.3 + LH / 2, LZ = -D / 2 + 0.3
  box(LW + 0.12, LH + 0.12, 0.14, std({ color: '#050506', roughness: 0.5 }), 0, LY, LZ - 0.08)
  const ledC = document.createElement('canvas'); ledC.width = 1792; ledC.height = 1008
  const ledT = new THREE.CanvasTexture(ledC); ledT.colorSpace = THREE.SRGBColorSpace; ledT.anisotropy = 8
  const ledM = new THREE.MeshBasicMaterial({ map: ledT, color: '#000', toneMapped: false, fog: false })
  add(new THREE.PlaneGeometry(LW, LH), ledM, 0, LY, LZ, false)
  // spill from the LED wall onto the stage, tables and carpet
  const spill = new THREE.RectAreaLight('#bcd0ff', 0, LW, LH); spill.position.set(0, LY, LZ + 0.05); spill.lookAt(0, LY, 5); scene.add(spill)

  // lectern + stage plants
  const lect = new THREE.Group(); lect.position.set(3.0, SY, SZ + 0.6); lect.rotation.y = -0.35; scene.add(lect)
  add(new THREE.BoxGeometry(0.62, 1.05, 0.42), std({ color: '#2a1f18', roughness: 0.45 }), 0, 0.52, 0, true, lect)
  add(new THREE.BoxGeometry(0.66, 0.04, 0.48), M.gold, 0, 1.06, 0, true, lect).rotation.x = -0.18
  add(new THREE.CylinderGeometry(0.004, 0.004, 0.35, 6), M.fixture, 0.12, 1.25, 0.08, false, lect).rotation.x = -0.6
  const plant = (x, z, s = 1) => {
    add(new THREE.CylinderGeometry(0.22 * s, 0.17 * s, 0.6 * s, 20), M.gold, x, SY + 0.3 * s, z)
    for (let i = 0; i < (mobile ? 10 : 22); i++) {
      const a = i * 2.39, r = 0.1 + (i % 5) * 0.06
      add(new THREE.SphereGeometry(0.12 + (i % 3) * 0.03, 10, 8), i % 4 ? M.leaf : M.bloom, x + Math.cos(a) * r * s, SY + (0.75 + (i % 7) * 0.1) * s, z + Math.sin(a) * r * s * 0.7)
    }
  }
  // in front of the side legs, so the drapes don't cut them
  plant(-3.75, SZ + SD / 2 - 0.35); plant(3.8, SZ + SD / 2 - 0.4, 0.9)

  // truss above the stage front with par cans
  const TY = H - 0.75, TZ = SZ + 1.5
  if (!mobile) {
    const bars = []
    for (const [dy, dz] of [[0, 0], [0.3, 0], [0, 0.3], [0.3, 0.3]]) bars.push(new THREE.CylinderGeometry(0.02, 0.02, 9, 8).rotateZ(Math.PI / 2).translate(0, TY + dy, TZ + dz))
    for (let i = 0; i <= 30; i++) {
      const x = -4.5 + i * 0.3
      bars.push(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 5).rotateX(Math.PI / 4).translate(x, TY + 0.15, TZ + 0.15))
      bars.push(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 5).rotateZ((i % 2 ? 1 : -1) * Math.PI / 4).translate(x, TY + 0.15, TZ + (i % 2) * 0.3))
    }
    add(mergeGeometries(bars), M.truss, 0, 0, 0, false)
  } else box(9, 0.3, 0.3, M.truss, 0, TY + 0.15, TZ + 0.15, false)
  const spots = [], beams = []
  const beamM = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })
  const xs = mobile ? [-2.6, 0, 2.6] : [-3.2, -1.6, 0, 1.6, 3.2]
  xs.forEach((x, i) => {
    const can = add(new THREE.CylinderGeometry(0.09, 0.11, 0.28, 14), M.fixture, x, TY - 0.15, TZ + 0.15, false)
    can.rotation.x = 0.6
    const tgt = new THREE.Vector3(x * 0.7, SY, SZ + 0.2)
    const sp = new THREE.SpotLight('#fff3e0', 0, 14, 0.32, 0.6, 1.1); sp.position.set(x, TY - 0.2, TZ + 0.15); sp.target.position.copy(tgt)
    sp.castShadow = !mobile && i % 2 === 0; sp.shadow.mapSize.set(1024, 1024); sp.shadow.bias = -0.0004
    scene.add(sp, sp.target); spots.push(sp)
    // visible beam: an open cone from the can to the stage
    const len = sp.position.distanceTo(tgt)
    const cone = new THREE.Mesh(new THREE.ConeGeometry(Math.tan(0.32) * len, len, 24, 1, true), beamM('#fff2dc'))
    cone.geometry.translate(0, -len / 2, 0)
    cone.position.copy(sp.position); cone.lookAt(tgt); cone.rotateX(-Math.PI / 2) // narrow at the can, wide on the stage
    scene.add(cone); beams.push(cone)
  })

  // wall washers (uplights) along the side walls, coloured per scene
  const ups = []
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const z = -3.9 + i * 2.75
    add(new THREE.BoxGeometry(0.16, 0.12, 0.16), M.fixture, s * (W / 2 - 0.3), 0.06, z, false)
    const u = new THREE.SpotLight('#a37bff', 0, 7, 0.55, 0.85, 1.3); u.position.set(s * (W / 2 - 0.3), 0.15, z); u.target.position.set(s * W / 2, 3.2, z)
    scene.add(u, u.target); ups.push(u)
  }

  // ---------- banquet rounds: draped cloth, place settings, chiavari chairs (instanced)
  const tables = mobile ? [[-3.4, 0.6], [0, 1.0], [3.4, 0.6], [-1.7, 4.0], [1.7, 4.0]] : [[-4.4, 0.4], [-1.5, 0.8], [1.5, 0.8], [4.4, 0.4], [-3.0, 3.9], [0, 4.3], [3.0, 3.9]]
  const R = 0.9
  const clothG = new THREE.CylinderGeometry(R, R + 0.12, 0.74, 72, 6, true)
  { const p = clothG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), t = (0.37 - y) / 0.74, f = 1 + Math.sin(a * 14) * 0.035 * t; p.setX(i, x * f); p.setZ(i, z * f) } clothG.computeVertexNormals() }
  const topG = new THREE.CylinderGeometry(R, R, 0.02, 72)
  const seats = 8
  // one chair, built once and instanced
  const chairParts = { frame: [], cushion: [] }
  const legH = 0.45
  for (const [lx, lz] of [[-0.18, -0.17], [0.18, -0.17], [-0.17, 0.18], [0.17, 0.18]]) chairParts.frame.push(new THREE.CylinderGeometry(0.012, 0.014, lz > 0 ? 0.95 : legH, 8).translate(lx, (lz > 0 ? 0.95 : legH) / 2, lz))
  for (const y of [0.62, 0.74, 0.86]) chairParts.frame.push(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 6).rotateZ(Math.PI / 2).translate(0, y, 0.185))
  for (let i = 0; i < 5; i++) chairParts.frame.push(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 6).translate(-0.12 + i * 0.06, 0.8, 0.185))
  chairParts.frame.push(new THREE.BoxGeometry(0.38, 0.03, 0.38).translate(0, legH, 0))
  chairParts.cushion.push(new THREE.BoxGeometry(0.36, 0.05, 0.36).translate(0, legH + 0.04, 0))
  const frameG = mergeGeometries(chairParts.frame), cushionG = mergeGeometries(chairParts.cushion)
  const n = tables.length * seats
  const frames = new THREE.InstancedMesh(frameG, M.gold, n), cushions = new THREE.InstancedMesh(cushionG, M.cushion, n)
  const plates = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.12, 0.012, 24), M.plate, n)
  const chargers = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.16, 0.008, 28), M.charger, n)
  const glasses = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.025, 0.16, 12, 1, true), M.glass, n)
  const napkins = new THREE.InstancedMesh(new THREE.ConeGeometry(0.045, 0.14, 4), M.cloth, n)
  for (const im of [frames, cushions, chargers, plates]) { im.castShadow = !mobile; im.receiveShadow = !mobile }
  const o = new THREE.Object3D(); let k = 0
  const flowers = []
  for (const [x, z] of tables) {
    add(clothG, M.cloth, x, 0.37, z)
    add(topG, M.cloth, x, 0.75, z)
    // centrepiece: tall gold stand with a flower ball and a candle ring
    add(new THREE.CylinderGeometry(0.02, 0.06, 0.55, 12), M.gold, x, 1.03, z, false)
    for (let i = 0; i < (mobile ? 8 : 18); i++) { const a = i * 2.4, r = 0.06 + (i % 4) * 0.035; flowers.push([x + Math.cos(a) * r, 1.36 + (i % 5) * 0.035 - r * 0.5, z + Math.sin(a) * r, i % 3 === 0]) }
    for (let i = 0; i < seats; i++) {
      const a = (i / seats) * Math.PI * 2 + Math.PI / seats
      o.position.set(x + Math.cos(a) * (R + 0.32), 0, z + Math.sin(a) * (R + 0.32)); o.rotation.set(0, -a + Math.PI / 2 + Math.PI, 0); o.updateMatrix()
      frames.setMatrixAt(k, o.matrix); cushions.setMatrixAt(k, o.matrix)
      o.position.set(x + Math.cos(a) * (R - 0.24), 0.766, z + Math.sin(a) * (R - 0.24)); o.rotation.set(0, 0, 0); o.updateMatrix(); chargers.setMatrixAt(k, o.matrix)
      o.position.y = 0.776; o.updateMatrix(); plates.setMatrixAt(k, o.matrix)
      o.position.y = 0.83; o.updateMatrix(); napkins.setMatrixAt(k, o.matrix)
      o.position.set(x + Math.cos(a + 0.28) * (R - 0.14), 0.84, z + Math.sin(a + 0.28) * (R - 0.14)); o.updateMatrix(); glasses.setMatrixAt(k, o.matrix)
      k++
    }
  }
  scene.add(frames, cushions, chargers, plates, glasses, napkins)
  const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 8, 6), M.bloom, flowers.length), fl2 = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 8, 6), M.bloom2, flowers.length)
  flowers.forEach(([x, y, z, pink], i) => { o.position.set(x, y, z); o.rotation.set(0, 0, 0); o.scale.setScalar(pink ? 0 : 1); o.updateMatrix(); fl.setMatrixAt(i, o.matrix); o.scale.setScalar(pink ? 1 : 0); o.updateMatrix(); fl2.setMatrixAt(i, o.matrix) })
  o.scale.setScalar(1)
  scene.add(fl, fl2)

  // ---------- general light: faint ambient + room fill that the scenes raise
  const amb = new THREE.HemisphereLight('#d7cbb8', '#2a1e1b', 0.06); scene.add(amb)
  const house = []
  for (const [x, z] of [[-3.4, 0.5], [3.4, 0.5], [0, 3.6], [0, -1.2]]) { const l = new THREE.PointLight('#ffd6a2', 0, 9, 1.4); l.position.set(x, H - 0.6, z); scene.add(l); house.push(l) }

  // ---------- LED content (sample)
  const serif = (s) => `400 ${s}px Didot, 'Bodoni 72', 'Playfair Display', Palatino, Georgia, serif`
  const sans = (s, w = 600) => `${w} ${s}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Noto Sans SC', sans-serif`
  function grid(x, w, h) { x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < w; i += 7) x.fillRect(i, 0, 1, h); for (let j = 0; j < h; j += 7) x.fillRect(0, j, w, 1); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; for (let i = 0; i <= w; i += w / 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke() } for (let j = 0; j <= h; j += h / 4.5) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke() } }
  const TINT = { 1: '#8fb0ff', 2: '#ffe8c8', 3: '#ffc89a', 4: '#ffffff', b: '#ffb878' }
  function paint(c, input, preset, pixel) {
    const x = c.getContext('2d'), w = c.width, h = c.height; x.save(); x.textAlign = 'left'
    if (preset === 2) {
      const g = x.createRadialGradient(w * .5, h * .55, 10, w * .5, h * .55, w * .7); g.addColorStop(0, '#5a3a1f'); g.addColorStop(1, '#140c08'); x.fillStyle = g; x.fillRect(0, 0, w, h)
      x.strokeStyle = 'rgba(224,201,158,.5)'; x.lineWidth = 2; x.strokeRect(w * .06, h * .1, w * .88, h * .8)
      x.textAlign = 'center'; x.fillStyle = '#e0c99e'; x.font = sans(h * .035, 700); x.fillText('ANNUAL PARTNERS FORUM', w / 2, h * .3)
      x.fillStyle = '#fbf3e4'; x.font = serif(h * .17); x.fillText('Coffee break', w / 2, h * .52)
      x.fillStyle = '#e0c99e'; x.font = sans(h * .05, 500); x.fillText('Session 2 begins at 3:30 PM', w / 2, h * .66)
    } else if (input === 1) {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#0a1630'); g.addColorStop(1, '#1d2f5e'); x.fillStyle = g; x.fillRect(0, 0, w, h)
      for (let i = 0; i < 6; i++) { const gg = x.createLinearGradient(0, h * (0.2 + i * 0.12), w, h * (0.5 + i * 0.06)); gg.addColorStop(0, 'rgba(130,170,255,0)'); gg.addColorStop(.6, `rgba(150,190,255,${0.08 + i * 0.02})`); gg.addColorStop(1, 'rgba(130,170,255,0)'); x.strokeStyle = gg; x.lineWidth = 3 + i; x.beginPath(); x.moveTo(0, h * (0.85 - i * 0.04)); x.bezierCurveTo(w * .35, h * (0.2 + i * .05), w * .65, h * (1 - i * .08), w, h * (0.3 + i * .05)); x.stroke() }
      x.fillStyle = '#c5ac80'; x.fillRect(w * .07, h * .24, w * .06, 5)
      x.fillStyle = '#ffffff'; x.font = sans(h * .04, 700); x.fillText('WELCOME TO THE', w * .07, h * .34)
      x.font = serif(h * .14); x.fillText('Annual Partners', w * .07, h * .5); x.fillText('Forum 2027', w * .07, h * .65)
      x.fillStyle = '#b8c8ea'; x.font = sans(h * .042, 500); x.fillText('Session 1 · Opening keynote · 9:30 AM', w * .07, h * .78)
      x.fillStyle = 'rgba(184,200,234,.6)'; x.font = sans(h * .028, 500); x.fillText('Sample content', w * .07, h * .92)
    } else if (input === 2) {
      x.fillStyle = '#f6f2ea'; x.fillRect(0, 0, w, h)
      x.fillStyle = '#15120d'; x.font = serif(h * .085); x.textAlign = 'center'; x.fillText('With thanks to our partners', w / 2, h * .2)
      const names = ['NORTHWIND', 'Harbour & Co', 'BLUE OAK', 'Lumen Labs', 'TIDEWAY', 'Kestrel']
      names.forEach((nm, i) => { const ccx = w * (0.2 + (i % 3) * 0.3), ccy = h * (0.45 + Math.floor(i / 3) * 0.27); x.strokeStyle = '#d8cfbf'; x.lineWidth = 2; x.strokeRect(ccx - w * .12, ccy - h * .1, w * .24, h * .17); x.fillStyle = '#3b352b'; x.font = i % 2 ? serif(h * .06) : sans(h * .05, 800); x.fillText(nm, ccx, ccy + h * .02) })
      x.fillStyle = '#8a8172'; x.font = sans(h * .028, 500); x.fillText('Sample names', w / 2, h * .95)
    } else if (input === 3) {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1b1820'); g.addColorStop(.62, '#2b2430'); g.addColorStop(.62, '#4a3628'); g.addColorStop(1, '#2a1d15'); x.fillStyle = g; x.fillRect(0, 0, w, h)
      x.fillStyle = 'rgba(255,240,210,.18)'; x.beginPath(); x.moveTo(w * .5, 0); x.lineTo(w * .38, h); x.lineTo(w * .72, h); x.closePath(); x.fill()
      x.fillStyle = '#2a1f18'; x.fillRect(w * .5, h * .45, w * .13, h * .32)
      x.fillStyle = '#d8b48f'; x.beginPath(); x.arc(w * .565, h * .3, h * .065, 0, 7); x.fill()
      x.fillStyle = '#26354d'; x.fillRect(w * .525, h * .37, w * .08, h * .2)
      x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(w * .04, h * .83, w * .36, h * .1)
      x.fillStyle = '#ff4d4d'; x.beginPath(); x.arc(w * .07, h * .88, h * .015, 0, 7); x.fill()
      x.fillStyle = '#fff'; x.font = sans(h * .042, 600); x.fillText('LIVE · Stage camera', w * .09, h * .895)
    } else {
      x.fillStyle = '#fbfbfa'; x.fillRect(0, 0, w, h)
      x.fillStyle = '#0f5c3e'; x.fillRect(0, 0, w, h * .014)
      x.fillStyle = '#0c0f13'; x.font = serif(h * .09); x.fillText('Programme · Day 1', w * .07, h * .2)
      const rows = [['9:30', 'Opening keynote'], ['10:15', 'Panel: retail in 2027'], ['12:00', 'Lunch'], ['14:00', 'Breakout workshops'], ['15:30', 'Coffee break']]
      rows.forEach(([t, s2], i) => { const y = h * (0.36 + i * 0.12); x.fillStyle = i === 0 ? '#0f5c3e' : '#6b7480'; x.font = sans(h * .045, 700); x.fillText(t, w * .07, y); x.fillStyle = '#0c0f13'; x.font = sans(h * .045, 500); x.fillText(s2, w * .2, y); x.fillStyle = '#e4e6e3'; x.fillRect(w * .07, y + h * .03, w * .86, 2) })
    }
    if (pixel) grid(x, w, h)
    x.restore()
  }

  // TV on a stand, angled to the audience
  const tvC = document.createElement('canvas'); tvC.width = 960; tvC.height = 540
  const tvT = new THREE.CanvasTexture(tvC); tvT.colorSpace = THREE.SRGBColorSpace
  const tvM = new THREE.MeshBasicMaterial({ map: tvT, color: '#000', toneMapped: false, fog: false })
  const tvG = new THREE.Group(); tvG.position.set(-5.4, 0, -2.3); tvG.rotation.y = 0.6; scene.add(tvG)
  add(new THREE.BoxGeometry(1.72, 0.99, 0.06), std({ color: '#0a0b0d', roughness: 0.4, metalness: 0.3 }), 0, 1.6, 0, true, tvG)
  add(new THREE.PlaneGeometry(1.66, 0.93), tvM, 0, 1.6, 0.032, false, tvG)
  add(new THREE.CylinderGeometry(0.03, 0.03, 1.15, 10), M.truss, 0, 0.57, -0.02, true, tvG)
  add(new THREE.BoxGeometry(0.7, 0.03, 0.5), M.truss, 0, 0.015, 0, true, tvG)

  let ledKey = '', tvKey = ''
  function redraw(s) {
    const lk = s.led + ':' + s.ledPreset, tk = String(s.tv)
    if (lk !== ledKey && (s.led || s.ledPreset === 2)) { ledKey = lk; paint(ledC, s.led, s.ledPreset, true); ledT.needsUpdate = true; spill.color.set(s.ledPreset === 2 ? TINT.b : TINT[s.led]) }
    if (tk !== tvKey && s.tv) { tvKey = tk; paint(tvC, s.tv, 0, false); tvT.needsUpdate = true }
  }

  // ---------- scene looks (Avolites lighting scenes 1-4)
  const LOOKS = {
    0: { house: 0.04, cove: 0.08, spot: 0, up: 0, upc: '#a37bff' },
    1: { house: 0.35, cove: 0.6, spot: 1, up: 0.55, upc: '#3f6bff' },   // presentation
    2: { house: 1, cove: 1, spot: 0.25, up: 0.5, upc: '#ffb35c' },      // break
    3: { house: 0.5, cove: 0.9, spot: 0.45, up: 1, upc: '#ff8a3d' },    // dinner
    4: { house: 0.08, cove: 0.3, spot: 0.8, up: 1, upc: '#a35bff' },    // party
  }
  const cur = { house: 0.04, cove: 0.08, spot: 0, up: 0, led: 0, tv: 0 }, tgt = { ...cur }
  const upColor = new THREE.Color('#a37bff')
  function apply(s) {
    const L = LOOKS[s.light] || LOOKS[0]
    Object.assign(tgt, { house: L.house, cove: L.cove, spot: L.spot, up: L.up, led: s.led || s.ledPreset === 2 ? 1 : 0, tv: s.tv ? 1 : 0 })
    upColor.set(L.upc)
    redraw(s)
    if (reduce) Object.assign(cur, tgt)
    kick()
  }

  // ---------- camera
  const base = new THREE.Vector3(), look = new THREE.Vector3()
  let px = 0, py = 0, ppx = 0, ppy = 0
  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false); camera.aspect = w / h
    const wide = innerWidth > 900
    camera.fov = wide ? 42 : 48
    if (wide) { base.set(0.3, 2.9, 9.0); look.set(0.2, 1.7, -4.5) } else { base.set(0, 2.7, 7.4); look.set(0, 2.0, -4.5) }
    const copyW = wide && copyEl ? copyEl.offsetWidth * 0.8 : 0
    if (copyW) camera.setViewOffset(w, h, -copyW / 2, h * 0.1, w, h); else camera.clearViewOffset()
    camera.updateProjectionMatrix(); kick()
  }
  if (!mobile && !reduce) addEventListener('pointermove', (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; kick() }, { passive: true })
  new ResizeObserver(frame).observe(canvas)

  let running = false, visible = true
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() }).observe(canvas)
  function kick() { if (!running && visible) { running = true; requestAnimationFrame(loop) } }
  function loop() {
    let busy = false
    for (const key in tgt) { const d = tgt[key] - cur[key]; if (Math.abs(d) > 0.002) { cur[key] += d * 0.07; busy = true } else cur[key] = tgt[key] }
    ppx += (px - ppx) * 0.06; ppy += (py - ppy) * 0.06
    if (Math.abs(px - ppx) > 0.001 || Math.abs(py - ppy) > 0.001) busy = true
    house.forEach((l) => l.intensity = 7 * cur.house)
    chand.forEach((l) => l.intensity = 5 * cur.house)
    crystal.emissiveIntensity = 0.15 + 1.6 * cur.house
    cove.emissiveIntensity = 3 * cur.cove
    downs.forEach((d) => d.material.emissiveIntensity = 2.2 * Math.max(cur.house, cur.cove * 0.6))
    sconces.forEach((sc) => sc.material.emissiveIntensity = 0.2 + 1.8 * cur.cove)
    spots.forEach((sp) => sp.intensity = 70 * cur.spot)
    beams.forEach((b) => b.material.opacity = 0.11 * cur.spot)
    ups.forEach((u) => { u.intensity = 30 * cur.up; u.color.copy(upColor) })
    ledM.color.setScalar(0.04 + 0.92 * cur.led); tvM.color.setScalar(0.04 + 0.9 * cur.tv)
    spill.intensity = 2.2 * cur.led
    amb.intensity = 0.06 + 0.22 * cur.house
    camera.position.set(base.x + ppx * 0.7, base.y - ppy * 0.25, base.z)
    camera.lookAt(look)
    renderer.render(scene, camera)
    if (busy) requestAnimationFrame(loop); else running = false
  }

  frame()
  requestAnimationFrame(() => { renderer.render(scene, camera); onReady?.() })
  // textures arrive after the first frame
  return { apply, kick }
}
