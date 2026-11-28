<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits(['enter'])

const leaving = ref(false)
const clockText = ref('--:--:--')
const cursorEl = ref(null)
const cursorMode = ref('dot')
const cursorVisible = ref(false)
const cameraWrapEl = ref(null)
const isDraggingCam = ref(false)
const shutterFlashing = ref(false)
const shutterPops = ref([])

// Deterministic warm floating sparkles / paper dust motes
function makeMotes(count, seed) {
  let s = seed
  const rand = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  const colors = ['#d5a397', '#e8b87d', '#86a69a', '#c97e63']
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(6 + rand() * 88).toFixed(1)}%`,
    top: `${(8 + rand() * 82).toFixed(1)}%`,
    size: `${(5 + rand() * 7).toFixed(1)}px`,
    color: colors[i % colors.length],
    delay: `${(rand() * 5).toFixed(2)}s`,
    dur: `${(5 + rand() * 4).toFixed(1)}s`,
  }))
}

const motes = makeMotes(22, 77)
const titleTokens = ['R', 'J', ' ', '·', ' ', '创', '作', '者', '的', '一', '天']
const subTokens = ['从', '醒', '来', '、', '拍', '摄', '、', '漫', '步', '，', '到', '深', '夜', '剪', '辑', '与', '告', '别']

let rafId = 0
let clockTimer = 0
let pointerX = -9999
let pointerY = -9999
let orbX = -9999
let orbY = -9999
let shoveNodes = []
let shoveState = []
let finePointer = false

// Camera drag + gentle spring-back physics state
const cam = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  rot: -3,
  scale: 1,
  dragging: false,
  pointerId: null,
  startClientX: 0,
  startClientY: 0,
  originX: 0,
  originY: 0,
  moved: false,
}

function triggerShutter() {
  shutterFlashing.value = true
  cam.scale = 0.88
  cam.vy -= 3.2
  const id = Date.now() + Math.random()
  shutterPops.value.push({ id, x: cam.x, y: cam.y })
  setTimeout(() => { shutterFlashing.value = false }, 220)
  setTimeout(() => {
    shutterPops.value = shutterPops.value.filter(p => p.id !== id)
  }, 820)
}

function onCameraDown(e) {
  e.preventDefault()
  cam.dragging = true
  cam.moved = false
  cam.pointerId = e.pointerId
  cam.startClientX = e.clientX
  cam.startClientY = e.clientY
  cam.originX = cam.x
  cam.originY = cam.y
  cam.vx = 0
  cam.vy = 0
  isDraggingCam.value = true
  e.currentTarget?.setPointerCapture?.(e.pointerId)
}

function onCameraMove(e) {
  if (!cam.dragging || e.pointerId !== cam.pointerId) return
  const dx = e.clientX - cam.startClientX
  const dy = e.clientY - cam.startClientY
  if (Math.hypot(dx, dy) > 6) cam.moved = true
  const nextX = cam.originX + dx
  const nextY = cam.originY + dy
  cam.vx = nextX - cam.x
  cam.vy = nextY - cam.y
  cam.x = nextX
  cam.y = nextY
}

function onCameraUp(e) {
  if (!cam.dragging || e.pointerId !== cam.pointerId) return
  cam.dragging = false
  isDraggingCam.value = false
  e.currentTarget?.releasePointerCapture?.(e.pointerId)
  if (!cam.moved) {
    triggerShutter()
  }
}

function updateClock() {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  clockText.value = `${h}:${m}:${s}`
}

function onPointerMove(e) {
  pointerX = e.clientX
  pointerY = e.clientY
  if (!cursorVisible.value) {
    orbX = pointerX
    orbY = pointerY
    cursorVisible.value = true
  }
}

function onPointerLeave() {
  cursorVisible.value = false
  pointerX = -9999
  pointerY = -9999
}

function onMouseOver(e) {
  const interactive = e.target?.closest?.('a, button, [role="button"], .cover-camera-wrap')
  cursorMode.value = interactive ? 'link' : 'dot'
}

function tick() {
  if (finePointer && cursorEl.value && cursorVisible.value) {
    orbX += (pointerX - orbX) * 0.28
    orbY += (pointerY - orbY) * 0.28
    cursorEl.value.style.transform = `translate3d(${orbX.toFixed(1)}px, ${orbY.toFixed(1)}px, 0)`
  }

  // Gentle damped spring return for the draggable camera
  if (cameraWrapEl.value) {
    if (cam.dragging) {
      const targetRot = Math.max(-22, Math.min(22, -3 + cam.vx * 0.7))
      cam.rot += (targetRot - cam.rot) * 0.25
      cam.scale += (1.08 - cam.scale) * 0.22
    } else {
      // Soft, slow spring back to (0, 0)
      const stiffness = 0.042
      const damping = 0.85
      cam.vx = (cam.vx - cam.x * stiffness) * damping
      cam.vy = (cam.vy - cam.y * stiffness) * damping
      cam.x += cam.vx
      cam.y += cam.vy
      if (Math.abs(cam.x) < 0.08 && Math.abs(cam.vx) < 0.08) { cam.x = 0; cam.vx = 0 }
      if (Math.abs(cam.y) < 0.08 && Math.abs(cam.vy) < 0.08) { cam.y = 0; cam.vy = 0 }
      const targetRot = -3 + cam.vx * 0.65
      cam.rot += (targetRot - cam.rot) * 0.14
      cam.scale += (1 - cam.scale) * 0.16
    }
    cameraWrapEl.value.style.transform = `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) rotate(${cam.rot.toFixed(2)}deg) scale(${cam.scale.toFixed(3)})`
  }

  for (let i = 0; i < shoveNodes.length; i++) {
    const el = shoveNodes[i]
    const st = shoveState[i]
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = cx - pointerX
    const dy = cy - pointerY
    const dist = Math.hypot(dx, dy) || 1
    let tx = 0
    let ty = 0
    if (dist < 92) {
      const push = Math.pow(1 - dist / 92, 1.4) * 22
      tx = (dx / dist) * push
      ty = (dy / dist) * push
    }
    st.x += (tx - st.x) * 0.18
    st.y += (ty - st.y) * 0.18
    el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0)`
  }

  rafId = requestAnimationFrame(tick)
}

function enterSite() {
  if (leaving.value) return
  leaving.value = true
  document.documentElement.removeAttribute('data-welcome-cursor-active')
  setTimeout(() => {
    emit('enter')
  }, 650)
}

function onKeydown(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    enterSite()
  }
}

onMounted(() => {
  document.body.style.overflow = 'hidden'
  updateClock()
  clockTimer = setInterval(updateClock, 1000)

  finePointer = matchMedia('(pointer: fine)').matches
  if (finePointer) {
    document.documentElement.setAttribute('data-welcome-cursor-active', '')
  }

  shoveNodes = Array.from(document.querySelectorAll('.welcome-cover [data-shove]'))
  shoveState = shoveNodes.map(() => ({ x: 0, y: 0 }))

  addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('mouseleave', onPointerLeave)
  document.addEventListener('mouseover', onMouseOver)
  addEventListener('keydown', onKeydown)

  rafId = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.documentElement.removeAttribute('data-welcome-cursor-active')
  removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('mouseleave', onPointerLeave)
  document.removeEventListener('mouseover', onMouseOver)
  removeEventListener('keydown', onKeydown)
  cancelAnimationFrame(rafId)
  clearInterval(clockTimer)
})
</script>

<template>
  <div class="welcome-cover" :class="{ 'is-leaving': leaving }" role="dialog" aria-modal="true" aria-label="欢迎封面页">
    <!-- Warm Storybook Ambient Background (matches Act 1-5 palette) -->
    <div class="ambient-layer" aria-hidden="true">
      <span class="warm-sun"></span>
      <svg class="cloud cloud-1" viewBox="0 0 180 70" fill="none">
        <path d="M24 56h128c14 0 22-8 22-18 0-10-8-18-19-18-3-12-14-20-28-20-13 0-24 8-28 19-4-3-9-5-15-5-11 0-20 8-21 19-10 1-17 7-17 15 0 5-2 8-22 8Z" fill="#fffaf0" opacity=".72" />
      </svg>
      <svg class="cloud cloud-2" viewBox="0 0 180 70" fill="none">
        <path d="M24 56h128c14 0 22-8 22-18 0-10-8-18-19-18-3-12-14-20-28-20-13 0-24 8-28 19-4-3-9-5-15-5-11 0-20 8-21 19-10 1-17 7-17 15 0 5-2 8-22 8Z" fill="#fffaf0" opacity=".55" />
      </svg>
      <span
        v-for="m in motes"
        :key="m.id"
        class="mote"
        :style="{ left: m.left, top: m.top, width: m.size, height: m.size, backgroundColor: m.color, animationDelay: m.delay, animationDuration: m.dur }"
      />
    </div>

    <!-- Bottom warm ground trim (smoothly links to Act 1 floor color) -->
    <div class="cover-floor-trim" aria-hidden="true"></div>

    <!-- Center Illustrated Book-Cover Card -->
    <main class="welcome-center">
      <!-- Draggable & clickable hand-drawn camera emblem with spring-back physics -->
      <div class="camera-anchor">
        <div
          ref="cameraWrapEl"
          class="cover-camera-wrap"
          :class="{ 'is-dragging': isDraggingCam, 'is-flashing': shutterFlashing }"
          role="button"
          tabindex="0"
          aria-label="拖动或点击相机拍照"
          title="可以拖动或点击拍照"
          @pointerdown="onCameraDown"
          @pointermove="onCameraMove"
          @pointerup="onCameraUp"
          @pointercancel="onCameraUp"
          @keydown.enter.stop.prevent="triggerShutter"
          @keydown.space.stop.prevent="triggerShutter"
        >
          <svg class="cover-emblem" viewBox="0 0 110 82" fill="none" aria-hidden="true">
            <rect x="34" y="10" width="30" height="14" rx="4" fill="#d5a397" stroke="#3b2c26" stroke-width="4" />
            <rect x="12" y="20" width="86" height="52" rx="11" fill="#465259" stroke="#3b2c26" stroke-width="4.5" />
            <circle cx="55" cy="46" r="17" fill="#f6ebd4" stroke="#3b2c26" stroke-width="4" />
            <circle cx="55" cy="46" r="9.5" fill="#6b838c" stroke="#3b2c26" stroke-width="3" />
            <circle cx="51.5" cy="42.5" r="2.8" fill="#fffaf0" />
            <circle cx="84" cy="32" r="4" fill="#f5d68e" stroke="#3b2c26" stroke-width="2.5" />
            <circle v-if="shutterFlashing" cx="84" cy="32" r="14" fill="#fff8d6" opacity=".88" />
          </svg>
        </div>
        <span
          v-for="pop in shutterPops"
          :key="pop.id"
          class="shutter-pop"
          :style="{ transform: `translate3d(calc(-50% + ${pop.x}px), ${pop.y}px, 0)` }"
          aria-hidden="true"
        >咔嚓 ✦</span>
      </div>

      <h1 class="welcome-title" aria-label="RJ · 创作者的一天">
        <span
          v-for="(ch, idx) in titleTokens"
          :key="`t-${idx}`"
          data-shove
          class="shove-char"
          :class="{ 'is-space': ch === ' ' }"
        >{{ ch === ' ' ? '\u00A0' : ch }}</span>
      </h1>

      <svg class="title-squiggle" viewBox="0 0 220 14" fill="none" aria-hidden="true">
        <path d="M6 9Q110 1 214 8" stroke="#c78367" stroke-width="3.2" stroke-linecap="round" />
      </svg>

      <p class="welcome-sub" aria-label="从醒来、拍摄、漫步，到深夜剪辑与告别">
        <span
          v-for="(ch, idx) in subTokens"
          :key="`s-${idx}`"
          data-shove
          class="shove-char"
        >{{ ch }}</span>
      </p>

      <button type="button" class="welcome-enter-btn" @click="enterSite">
        <span>翻开今天的故事</span>
        <span class="enter-arrow">→</span>
      </button>
    </main>

    <!-- Subtle warm shutter flash overlay when clicking the camera -->
    <div class="cover-shutter-flash" :class="{ active: shutterFlashing }" aria-hidden="true"></div>

    <!-- Bottom-left Warm Clock & Bottom-right Subtle Hint -->
    <div class="welcome-clock" aria-hidden="true">{{ clockText }}</div>
    <div class="welcome-hint" aria-hidden="true">点击按钮或按回车进入</div>

    <!-- Warm Golden Orb Cursor -->
    <div
      ref="cursorEl"
      class="welcome-cursor"
      :data-mode="cursorMode"
      :style="{ opacity: cursorVisible ? 1 : 0 }"
      aria-hidden="true"
    >
      <div class="welcome-cursor__shape"></div>
    </div>
  </div>
</template>

<style scoped>
.welcome-cover {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: linear-gradient(180deg, #f6ebd4 0%, #f1dec4 64%, #e5c3b1 100%);
  color: #3f2f29;
  overflow: hidden;
  display: grid;
  place-items: center;
  transition: transform .65s cubic-bezier(.22, 1, .36, 1), opacity .5s ease;
}
.welcome-cover.is-leaving {
  transform: translate3d(0, -100%, 0);
  opacity: 0;
  pointer-events: none;
}

/* Warm Ambient Sun, Clouds & Paper Motes */
.ambient-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.warm-sun {
  position: absolute;
  right: 12%;
  top: 10%;
  width: clamp(72px, 8.5vw, 120px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #f8dfa2;
  box-shadow: 0 0 0 18px rgba(248, 223, 162, .25);
}
.cloud {
  position: absolute;
  width: clamp(130px, 16vw, 220px);
  height: auto;
}
.cloud-1 {
  left: 9%;
  top: 16%;
  animation: cloud-drift 18s ease-in-out infinite alternate;
}
.cloud-2 {
  right: 18%;
  top: 26%;
  width: clamp(100px, 12vw, 170px);
  animation: cloud-drift 22s ease-in-out infinite alternate-reverse;
}
@keyframes cloud-drift {
  from { transform: translateX(-16px); }
  to { transform: translateX(22px); }
}

.mote {
  position: absolute;
  border-radius: 50%;
  opacity: .38;
  animation: mote-float ease-in-out infinite alternate;
}
@keyframes mote-float {
  from { transform: translateY(0) scale(1); opacity: .28; }
  to { transform: translateY(-14px) scale(1.18); opacity: .52; }
}

.cover-floor-trim {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 14px;
  background: #8c6b5f;
  border-top: 3px solid rgba(59, 44, 38, .35);
  pointer-events: none;
}

/* Center Storybook Cover */
.welcome-center {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 28px 24px;
  max-width: min(92vw, 680px);
}
.camera-anchor {
  position: relative;
  display: inline-block;
  margin: 0 auto 22px;
}
.cover-camera-wrap {
  display: inline-block;
  touch-action: none;
  user-select: none;
  cursor: grab;
  will-change: transform;
  transform: rotate(-3deg);
  filter: drop-shadow(0 6px 0 rgba(59, 44, 38, .12));
  transition: filter .2s ease;
}
.cover-camera-wrap.is-dragging {
  cursor: grabbing;
  filter: drop-shadow(0 18px 18px rgba(59, 44, 38, .22));
}
.cover-emblem {
  display: block;
  width: clamp(78px, 8.2vw, 104px);
  height: auto;
  pointer-events: none;
}
.shutter-pop {
  position: absolute;
  left: 50%;
  top: -16px;
  font-family: "ZCOOL KuaiLe", "Caveat", cursive;
  font-size: 16px;
  color: #b56549;
  white-space: nowrap;
  pointer-events: none;
  animation: pop-rise .8s ease-out forwards;
}
@keyframes pop-rise {
  0% { opacity: 0; margin-top: 8px; }
  22% { opacity: 1; margin-top: -2px; }
  100% { opacity: 0; margin-top: -28px; }
}
.cover-shutter-flash {
  position: fixed;
  inset: 0;
  z-index: 220;
  background: #fffdf5;
  opacity: 0;
  pointer-events: none;
  transition: opacity .22s ease-out;
}
.cover-shutter-flash.active {
  opacity: .55;
  transition: opacity .04s ease-in;
}
.welcome-title {
  margin: 0 0 10px;
  font-family: "ZCOOL KuaiLe", "Caveat", "Segoe Print", "KaiTi", cursive;
  font-size: clamp(36px, 5.6vw, 64px);
  font-weight: 400;
  letter-spacing: .06em;
  line-height: 1.2;
  color: #3f2f29;
}
.title-squiggle {
  display: block;
  width: clamp(160px, 24vw, 240px);
  height: auto;
  margin: 0 auto 20px;
}
.welcome-sub {
  margin: 0 auto 38px;
  font-family: "ZCOOL KuaiLe", "Caveat", "Segoe Print", "KaiTi", cursive;
  font-size: clamp(16px, 1.8vw, 22px);
  line-height: 1.75;
  color: #6d564c;
  letter-spacing: .05em;
}
.shove-char {
  display: inline-block;
  will-change: transform;
}
.shove-char.is-space {
  width: 0.28em;
}

/* Tactile Illustrated Button (matches wooden frames & flat-vector outline style) */
.welcome-enter-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 32px;
  border-radius: 999px;
  border: 3.5px solid #3b2c26;
  background: #c97e63;
  color: #fffaf0;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: .08em;
  cursor: pointer;
  box-shadow: 0 5px 0 #3b2c26;
  transition: transform .16s ease, box-shadow .16s ease, background .16s ease;
}
.welcome-enter-btn:hover,
.welcome-enter-btn:focus-visible {
  background: #d58b6f;
  transform: translateY(-2px);
  box-shadow: 0 7px 0 #3b2c26;
  outline: none;
}
.welcome-enter-btn:active {
  transform: translateY(3px);
  box-shadow: 0 2px 0 #3b2c26;
}
.enter-arrow {
  transition: transform .18s ease;
}
.welcome-enter-btn:hover .enter-arrow {
  transform: translateX(4px);
}

/* Bottom Clock & Hint */
.welcome-clock,
.welcome-hint {
  position: absolute;
  bottom: 28px;
  font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .12em;
  color: #7c6055;
  pointer-events: none;
}
.welcome-clock { left: 26px; }
.welcome-hint { right: 26px; }

/* Warm Sun-Orb Cursor */
.welcome-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 250;
  pointer-events: none;
  will-change: transform;
  transition: opacity .25s ease;
}
.welcome-cursor__shape {
  position: absolute;
  top: 0;
  left: 0;
  width: 18px;
  height: 18px;
  margin-top: -9px;
  margin-left: -9px;
  border-radius: 9999px;
  background: rgba(201, 126, 99, .78);
  border: 2px solid #3b2c26;
  box-shadow: 0 0 14px rgba(201, 126, 99, .35);
  transition: width .24s ease, height .24s ease, margin .24s ease, background .24s ease;
}
.welcome-cursor[data-mode="link"] .welcome-cursor__shape {
  width: 32px;
  height: 32px;
  margin-top: -16px;
  margin-left: -16px;
  background: rgba(248, 223, 162, .55);
}

@media (max-width: 640px) {
  .welcome-hint { display: none; }
  .welcome-clock { left: 50%; transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .cloud-1, .cloud-2, .mote { animation: none; }
}
</style>

<style>
html[data-welcome-cursor-active],
html[data-welcome-cursor-active] * {
  cursor: none !important;
}
</style>
