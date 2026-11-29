import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// 性能打点（performance.mark，开销可忽略）：JS 开始执行 → Canvas 创建 → 首帧 → 加载屏消失
performance.mark('sr:js')
// 3D 块和 HDRI 不在这里启动。首屏先画 poster.webp（index.html），App 在空闲时再加载场景，
// 避免 three 的下载和解析抢在海报之前、把 LCP 拖到第一帧 WebGL。
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
