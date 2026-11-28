<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import StoryCharacter from './components/StoryCharacter.vue'
import SceneSvgs from './components/SceneSvgs.vue'
import GuestbookPage from './components/GuestbookPage.vue'
import SpringDrag from './components/SpringDrag.vue'
import './story.css'

const track = ref(null)
const unit = ref(0)
const photoOpen = ref(null)
const showreelOpen = ref(false)
const heroPickedUp = ref(false)
const heroDizzy = ref(false)
const heroBubble = ref('')
const pickupFrame = ref(0)

// Frames 0..5: 惊讶 / 慌张红脸 / 鼓腮帮子 / 挤眼 / 吐舌搞怪 / 佛系嫌弃
// Frame 6: 蚊香眼 @_@ (摇晃触发)
const exprBubbles = [
  ['诶？！', '飞起来啦 ✦'],
  ['放我下来！', '轻点儿拎~'],
  ['哼，别乱拎我！', '相机别掉了！'],
  ['救命呀！', '轻点儿~'],
  ['抓到我啦~', '略略略 ✦'],
  ['行吧，随便你…', '习惯了 -_-'],
]
const dizzyPickupBubbles = ['头晕眼花啦 @_@', '别晃啦要吐了~', '天旋地转 ✦', '停停停！！']

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function nextNormalExpr(prev) {
  let next = Math.floor(Math.random() * 6)
  if (next === prev) next = (next + 1) % 6
  return next
}

function onHeroDragChange(active) {
  if (heroPickedUp.value === active) return
  heroPickedUp.value = active
  heroDizzy.value = false
  if (active) {
    // Pick 1 random expression for this entire pickup (stays steady, no rapid flashing)
    const chosen = nextNormalExpr(pickupFrame.value)
    pickupFrame.value = chosen
    heroBubble.value = pickRandom(exprBubbles[chosen] || exprBubbles[0])
  } else {
    heroBubble.value = ''
  }
}

function onHeroDizzyChange(dizzy) {
  if (!heroPickedUp.value) return
  if (dizzy && !heroDizzy.value) {
    heroDizzy.value = true
    pickupFrame.value = 6
    heroBubble.value = pickRandom(dizzyPickupBubbles)
  }
}

const acts = [
  { label: '卧室 · 醒来', jump: 0.24, wall: '#d5a397', floor: '#8c6b5f', dark: false },
  { label: '影棚 · 拍摄', jump: 1.32, wall: '#c8d6cc', floor: '#7e887f', dark: false },
  { label: '街道 · 漫步', jump: 2.32, wall: '#e0936d', floor: '#2d3035', dark: false },
  { label: '房间 · 剪辑', jump: 3.32, wall: '#182638', floor: '#26384d', dark: true },
  { label: '阳台 · 告别', jump: 4.55, wall: '#151b24', floor: '#493b3c', dark: true },
]

const characterSprites = [
  '/character-actions/act-0-wake.png',
  '/character-actions/act-1-prepare.png',
  '/character-actions/act-2-camera.png',
  '/character-actions/act-3-walk.png',
  '/character-actions/act-4-headphones.png',
  '/character-actions/act-5-wave.png',
  '/character-actions/act-pickup-v2.png',
]

let target = 0
let frameId = 0
let lastTime = 0
let moving = false
let reducedMotion = false

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const between = (value, start, end) => clamp((value - start) / (end - start))
const easeOut = t => 1 - Math.pow(1 - clamp(t), 3)
const easeInOut = t => {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}
const sceneProgress = index => clamp(unit.value - index)

function lerpColor(a, b, t) {
  return `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * t)).join(',')})`
}

const activeActIndex = computed(() => Math.min(4, Math.floor(unit.value + 0.12)))

const skyColor = computed(() => {
  const t = easeInOut(between(sceneProgress(0), 0.14, 0.44))
  return lerpColor([56, 59, 64], [129, 174, 182], t)
})

// Smoothly adapt top-left brand text color to the live background directly behind it
const brandStyle = computed(() => {
  const u = unit.value
  let rgb = [249, 242, 220]
  let shadow = '0 1px 6px rgba(0, 0, 0, .35)'

  if (u < 0.62) {
    // Act 1 sky transitions from dark charcoal (#383b40) -> morning teal (#81aeb6)
    const t = easeInOut(between(u, 0.16, 0.42))
    rgb = [
      Math.round(249 + (30 - 249) * t),
      Math.round(242 + (47 - 242) * t),
      Math.round(220 + (54 - 220) * t),
    ]
    shadow = t < 0.5 ? '0 1px 6px rgba(0, 0, 0, .35)' : 'none'
  } else if (u < 1.0) {
    // Sky lifts off -> dusty rose wall -> Act 2 sage wall
    const t = easeInOut(between(u, 0.62, 0.96))
    rgb = [
      Math.round(30 + (42 - 30) * t),
      Math.round(47 + (58 - 47) * t),
      Math.round(54 + (52 - 54) * t),
    ]
    shadow = 'none'
  } else if (u < 2.0) {
    // Act 2 sage -> Act 3 warm terracotta
    const t = easeInOut(between(u, 1.76, 2.0))
    rgb = [
      Math.round(42 + (59 - 42) * t),
      Math.round(58 + (40 - 58) * t),
      Math.round(52 + (32 - 52) * t),
    ]
    shadow = 'none'
  } else if (u < 3.0) {
    // Act 3 warm terracotta -> Act 4 midnight navy
    const t = easeInOut(between(u, 2.76, 3.0))
    rgb = [
      Math.round(59 + (248 - 59) * t),
      Math.round(40 + (239 - 40) * t),
      Math.round(32 + (214 - 32) * t),
    ]
    shadow = t > 0.5 ? '0 1px 6px rgba(0, 0, 0, .35)' : 'none'
  } else {
    // Act 4 & Act 5 dark night scenes
    rgb = [248, 239, 214]
    shadow = '0 1px 6px rgba(0, 0, 0, .35)'
  }

  return {
    color: `rgb(${rgb.join(',')})`,
    textShadow: shadow,
  }
})

// Every Last Drop-style seamless vertical color-band wipe (ZERO opacity dissolve!)
// Within each act i (unit in [i, i+1]):
//   0.00 -> 0.14: Act i props physically slide IN (opacity stays 1)
//   0.14 -> 0.62: Act i holds cleanly on screen
//   0.62 -> 0.76: Act i props physically slide OUT (clearing to a pure solid color stage)
//   0.76 -> 1.00: Pure solid-color transition! Act i+1's solid wall scrolls UP from 100% -> 0%
function backdropBandStyle(actIndex) {
  const rel = unit.value - actIndex
  let y = 0
  if (actIndex > 0 && rel < 0) {
    // Incoming band wipes smoothly up from bottom during previous act's 0.76 -> 1.00
    const wipeIn = easeInOut(between(rel, -0.24, 0))
    y = (1 - wipeIn) * 100
  } else if (actIndex < 4 && rel > 0.76) {
    // Outgoing band pushes up cleanly off the top
    const wipeOut = easeInOut(between(rel, 0.76, 1.0))
    y = -wipeOut * 100
  }
  const offscreen = y <= -99.5 || y >= 99.5
  return {
    backgroundColor: acts[actIndex].wall,
    transform: `translate3d(0, ${y.toFixed(2)}%, 0)`,
    visibility: offscreen ? 'hidden' : 'visible',
  }
}

function floorBandStyle(actIndex) {
  const rel = unit.value - actIndex
  const enter = actIndex === 0 ? 1 : easeOut(between(rel, -0.04, 0.10))
  const exit = actIndex === 4 ? 0 : easeInOut(between(rel, 0.68, 0.80))
  const y = ((1 - enter) + exit) * 110
  return {
    backgroundColor: acts[actIndex].floor,
    transform: `translate3d(0, ${y.toFixed(2)}%, 0)`,
    visibility: y >= 108 ? 'hidden' : 'visible',
  }
}

// Physical mechanical slide-in / slide-out at crisp opacity: 1 (NO crossfade dissolve!)
function propSlide(actIndex, dir = 'left', extraX = 0, extraY = 0) {
  const rel = unit.value - actIndex
  const enter = actIndex === 0 ? 1 : easeOut(between(rel, 0.0, 0.14))
  const exit = actIndex === 4 ? 0 : easeInOut(between(rel, 0.62, 0.76))
  const off = (1 - enter) + exit

  let dx = extraX
  let dy = extraY
  if (dir === 'left') dx -= off * 145
  else if (dir === 'right') dx += off * 145
  else if (dir === 'top') dy -= off * 155
  else if (dir === 'bottom') dy += off * 145

  const hidden = off >= 0.995
  return {
    transform: `translate3d(${dx.toFixed(2)}%, ${dy.toFixed(2)}%, 0)`,
    visibility: hidden ? 'hidden' : 'visible',
  }
}

function readPosition() {
  if (!track.value) return
  const bounds = track.value.getBoundingClientRect()
  target = clamp(-bounds.top / Math.max(1, bounds.height - innerHeight), 0, 1) * 5
  if (!moving) {
    moving = true
    lastTime = 0
    frameId = requestAnimationFrame(animate)
  }
}

function animate(time) {
  const dt = lastTime ? Math.min(64, time - lastTime) : 16
  lastTime = time
  const factor = reducedMotion ? 1 : 1 - Math.exp(-dt / 100)
  const next = unit.value + (target - unit.value) * factor
  unit.value = Math.abs(target - next) < 0.0002 ? target : next
  if (unit.value !== target) frameId = requestAnimationFrame(animate)
  else moving = false
}

const character = computed(() => {
  if (heroPickedUp.value) {
    return { pose: 'pickup', frame: pickupFrame.value, flip: false }
  }
  const value = unit.value
  if (value < 0.44) {
    return { pose: 'sleep', frame: Math.min(3, Math.floor(between(value, 0, 0.40) * 4)), flip: false }
  }
  const index = Math.min(4, Math.floor(value))
  const poses = ['prepare', 'camera', 'walk', 'edit', 'wave']
  const start = index === 0 ? 0.44 : index
  const end = index === 0 ? 0.74 : index + 0.72
  const fraction = between(value, start, end)
  return {
    pose: poses[index],
    frame: Math.min(7, Math.floor(fraction * 8)),
    flip: index === 2,
  }
})

// Protagonist grounded strictly on --floor-h across all viewports (12/8/6-col responsive grid)
const characterStyle = computed(() => {
  const value = unit.value
  const index = Math.min(4, Math.floor(value))
  const current = value - index

  let scale = 1
  let left = 50
  // Compensate sprite transparent bottom padding (~3-4%) + plant shoes solidly onto the floor strip
  let bottomExpr = 'calc(var(--floor-h) - var(--hero-size) * 0.065)'
  let bob = 0

  if (value < 0.44) {
    scale = 0.78
    left = 48.5
    const settle = between(value, 0.04, 0.40)
    // Proportional to --bed-w so sleeping hero ALWAYS nests snugly in the bed on every screen size
    bottomExpr = `calc(var(--floor-h) + var(--bed-w) * ${(0.14 - settle * 0.02).toFixed(3)})`
  } else if (value < 0.62) {
    const t = easeOut(between(value, 0.44, 0.62))
    scale = 0.78 + 0.22 * t
    left = 48.5 + 1.5 * t
    bottomExpr = `calc(var(--floor-h) + var(--bed-w) * ${(0.12 * (1 - t)).toFixed(3)} - var(--hero-size) * ${(0.065 * t).toFixed(3)})`
  } else if (index === 2) {
    left = 47 + between(current, 0, 0.64) * 6
    bottomExpr = 'calc(var(--floor-h) - var(--hero-size) * 0.085)'
    bob = -Math.abs(Math.sin(current * Math.PI * 6)) * 5
  } else if (index === 3) {
    left = 50
    bottomExpr = 'calc(var(--floor-h) - var(--hero-size) * 0.065)'
    scale = 0.96
  } else if (index === 4) {
    left = 50
    bottomExpr = 'calc(var(--floor-h) - var(--hero-size) * 0.065)'
  }

  return {
    left: `${left}%`,
    bottom: bottomExpr,
    transform: `translate3d(-50%, ${bob.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
    transformOrigin: 'center bottom',
  }
})

const bedStyle = computed(() => {
  const t = easeInOut(between(unit.value, 0.44, 0.64))
  return {
    transform: `translate3d(-50%, ${(t * 140).toFixed(2)}%, 0)`,
    visibility: t > 0.99 ? 'hidden' : 'visible',
  }
})

function jump(index) {
  if (!track.value) return
  const clamped = Math.max(0, Math.min(4, index))
  const top = track.value.getBoundingClientRect().top + scrollY
  const travel = track.value.offsetHeight - innerHeight
  scrollTo({ top: top + travel * acts[clamped].jump / 5, behavior: reducedMotion ? 'instant' : 'smooth' })
}

function stepAct(delta) {
  jump(activeActIndex.value + delta)
}

function scrollToTop() {
  scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
}

function scrollToGuestbook() {
  const el = document.getElementById('guestbook')
  if (el) el.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    photoOpen.value = null
    showreelOpen.value = false
    return
  }
  const tag = event.target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || photoOpen.value || showreelOpen.value) return
  if (event.key === 'ArrowDown' || event.key === 'PageDown') {
    event.preventDefault()
    if (activeActIndex.value < 4) stepAct(1)
    else scrollToGuestbook()
  } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
    event.preventDefault()
    if (scrollY > (track.value?.offsetHeight || 0) - innerHeight + 40) jump(4)
    else if (activeActIndex.value > 0) stepAct(-1)
  }
}

onMounted(() => {
  reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  characterSprites.forEach(src => { const img = new Image(); img.src = src })
  readPosition()
  addEventListener('scroll', readPosition, { passive: true })
  addEventListener('resize', readPosition)
  addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  removeEventListener('scroll', readPosition)
  removeEventListener('resize', readPosition)
  removeEventListener('keydown', handleKeydown)
  cancelAnimationFrame(frameId)
})
</script>

<template>
  <main class="story-track" ref="track" id="top">
    <div class="world">
      <!-- Seamless Vertical Solid-Color Wipe Bands (ZERO dissolve!) -->
      <div
        v-for="(act, idx) in acts"
        :key="act.label"
        class="backdrop-band"
        :style="backdropBandStyle(idx)"
      ></div>

      <!-- Full-bleed crisp floor / road strips per act (rise from bottom cleanly) -->
      <div
        v-for="(act, idx) in acts"
        :key="`floor-${idx}`"
        class="world-floor"
        :style="floorBandStyle(idx)"
      >
        <div
          v-if="idx === 2"
          class="road-dashes"
          :style="{ backgroundPositionX: `${-sceneProgress(2) * 900}px` }"
        ></div>
      </div>

      <!-- Act 1 Sky Band (rises out cleanly before vertical color wipe) -->
      <div class="sky-band" :style="[propSlide(0, 'top'), { backgroundColor: skyColor }]">
        <span class="sky-moon" :style="{ transform: `translateY(${-between(sceneProgress(0), 0.12, 0.42) * 140}px)` }"></span>
        <span class="sky-sun" :style="{ transform: `translateY(${(1 - between(sceneProgress(0), 0.25, 0.48)) * 140}px)` }"></span>
        <span class="sky-star s1" :style="{ opacity: 1 - between(sceneProgress(0), 0.14, 0.36) }"></span>
        <span class="sky-star s2" :style="{ opacity: 1 - between(sceneProgress(0), 0.14, 0.36) }"></span>
        <span class="sky-star s3" :style="{ opacity: 1 - between(sceneProgress(0), 0.14, 0.36) }"></span>
      </div>

      <!-- Minimal Brand Corner (color adapts continuously to live background) -->
      <header class="brand-mark" :style="brandStyle" aria-label="RJ 个人作品集">
        <button type="button" class="brand-btn" @click="scrollToTop">RJ.</button>
        <span class="brand-sub">{{ acts[activeActIndex].label }}</span>
      </header>

      <!-- Unified Responsive Vector Stage (all props & hero draggable with spring-back!) -->
      <div class="stage-canvas">
        <!-- ACT 1: BEDROOM -->
        <div class="prop prop-bed-poster" :style="propSlide(0, 'left')"><SpringDrag><SceneSvgs name="bed-poster" /></SpringDrag></div>
        <div class="prop prop-bed-desk" :style="propSlide(0, 'left')"><SpringDrag><SceneSvgs name="bed-desk" /></SpringDrag></div>
        <div class="prop prop-bed-nightstand" :style="propSlide(0, 'right')"><SpringDrag><SceneSvgs name="bed-nightstand" /></SpringDrag></div>
        <div class="prop prop-bed-back" :style="bedStyle"><SceneSvgs name="bed-back" /></div>

        <!-- ACT 2: PHOTO STUDIO -->
        <div class="prop prop-studio-light-l" :style="propSlide(1, 'top')"><SpringDrag><SceneSvgs name="studio-light" /></SpringDrag></div>
        <div class="prop prop-studio-light-r" :style="propSlide(1, 'top')"><SpringDrag><SceneSvgs name="studio-light" /></SpringDrag></div>
        <div class="prop studio-photo photo-1" :style="propSlide(1, 'top')">
          <SpringDrag>
            <button type="button" class="prop-btn-full" aria-label="查看原图：晴空芦苇" @click="photoOpen = { src: '/photos/P1029617.jpg', title: '晴空芦苇' }">
              <SceneSvgs name="studio-photo-1" />
            </button>
          </SpringDrag>
        </div>
        <div class="prop studio-photo photo-2" :style="propSlide(1, 'top')">
          <SpringDrag>
            <button type="button" class="prop-btn-full" aria-label="查看原图：逆光高楼" @click="photoOpen = { src: '/photos/P1029590.jpg', title: '逆光高楼' }">
              <SceneSvgs name="studio-photo-2" />
            </button>
          </SpringDrag>
        </div>
        <div class="prop studio-photo photo-3" :style="propSlide(1, 'top')">
          <SpringDrag>
            <button type="button" class="prop-btn-full" aria-label="查看原图：秋日金菊" @click="photoOpen = { src: '/photos/P1029593.jpg', title: '秋日金菊' }">
              <SceneSvgs name="studio-photo-3" />
            </button>
          </SpringDrag>
        </div>
        <div class="prop prop-studio-softbox" :style="propSlide(1, 'left')"><SpringDrag><SceneSvgs name="studio-softbox" /></SpringDrag></div>
        <div class="prop prop-studio-chair" :style="propSlide(1, 'right')"><SpringDrag><SceneSvgs name="studio-chair" /></SpringDrag></div>

        <!-- ACT 3: STREET FILM -->
        <div class="prop prop-street-sun" :style="propSlide(2, 'top', -sceneProgress(2) * 12, -Math.sin(sceneProgress(2) * Math.PI) * 10)">
          <SpringDrag><div class="street-sun-orb"></div></SpringDrag>
        </div>
        <div class="prop prop-street-cafe" :style="propSlide(2, 'left', -sceneProgress(2) * 12, 0)"><SpringDrag><SceneSvgs name="street-cafe" /></SpringDrag></div>
        <div class="prop prop-street-billboard" :style="propSlide(2, 'right', -sceneProgress(2) * 10, 0)">
          <SpringDrag>
            <SceneSvgs name="street-billboard" />
            <button type="button" class="billboard-play-btn" aria-label="播放 SHOWREEL 影像集锦" @click="showreelOpen = true">
              <svg viewBox="0 0 90 60" fill="none" aria-hidden="true">
                <path d="M44 6c14-1 25 8 26 21 1 14-9 24-24 25-15 1-26-8-26-22 0-14 11-23 24-24Z" stroke="#f3efe4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M39 20c0 7 0 14 1 20 6-3 12-7 17-10-6-4-12-7-18-10Z" stroke="#f3efe4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M8 19l5 2M11 33l4-1M81 17l-5 2M79 32l-4-1" stroke="#f3efe4" stroke-width="2.2" stroke-linecap="round" opacity=".75" />
              </svg>
            </button>
          </SpringDrag>
        </div>

        <!-- ACT 4: LATE-NIGHT EDITING ROOM -->
        <div class="prop prop-edit-window" :style="propSlide(3, 'left')"><SpringDrag><SceneSvgs name="edit-window" /></SpringDrag></div>
        <div class="prop prop-edit-wall" :style="propSlide(3, 'top')">
          <SpringDrag>
            <SceneSvgs name="edit-studio-wall" />
            <div class="edit-timeline">
              <i></i><i></i><i></i>
              <b :style="{ left: `${6 + between(sceneProgress(3), 0.14, 0.68) * 86}%` }"></b>
            </div>
          </SpringDrag>
        </div>
        <div class="prop prop-edit-shelf" :style="propSlide(3, 'right')"><SpringDrag><SceneSvgs name="edit-shelf" /></SpringDrag></div>

        <!-- ACT 5: BALCONY NIGHT -->
        <div class="prop prop-balcony-city" :style="propSlide(4, 'bottom')"><SceneSvgs name="night-city" /></div>
        <div class="prop prop-balcony-lights" :style="propSlide(4, 'top')"><SpringDrag><SceneSvgs name="string-lights" /></SpringDrag></div>
        <div class="prop prop-balcony-moon" :style="propSlide(4, 'top')"><SpringDrag><div class="balcony-moon-orb"></div></SpringDrag></div>
        <div class="prop prop-balcony-lantern" :style="propSlide(4, 'left')"><SpringDrag><SceneSvgs name="balcony-lantern" /></SpringDrag></div>
        <div class="prop prop-balcony-table" :style="propSlide(4, 'right')">
          <SpringDrag>
            <SceneSvgs name="balcony-table" />
            <a
              href="https://v.douyin.com/Rg37zQa6w50/"
              target="_blank"
              rel="noopener noreferrer"
              class="balcony-screen-link"
              aria-label="访问抖音主页"
              title="点击访问抖音主页 ↗"
            >
              <span class="screen-link-tip">抖音主页 ↗</span>
            </a>
          </SpringDrag>
        </div>

        <!-- CENTRAL PERSISTENT PROTAGONIST (Draggable "pick-up" physics + bubbles + floor shadow!) -->
        <div class="one-hero" :style="characterStyle">
          <SpringDrag
            mode="hero"
            :bubble="heroBubble"
            @drag-change="onHeroDragChange"
            @dizzy-change="onHeroDizzyChange"
          >
            <StoryCharacter
              class="hero-sprite-inner"
              :pose="character.pose"
              :frame="character.frame"
              :flip="character.flip"
            />
          </SpringDrag>
        </div>

        <!-- FOREGROUND LAYERS -->
        <div class="prop prop-bed-front" :style="bedStyle"><SpringDrag><SceneSvgs name="bed-front" /></SpringDrag></div>
        <div class="prop prop-edit-rear-desk" :style="propSlide(3, 'bottom')"><SpringDrag><SceneSvgs name="edit-rear-desk" /></SpringDrag></div>
      </div>

      <!-- Full-screen camera flash -->
      <div
        class="camera-flash"
        :style="{ opacity: unit >= 1 && unit < 2 ? 0.62 * (1 - clamp(Math.abs(sceneProgress(1) - 0.38) / 0.055)) : 0 }"
      ></div>

      <!-- Modals -->
      <div v-if="photoOpen" class="guest-dialog-backdrop" @click.self="photoOpen = null">
        <div class="photo-dialog photo-lightbox">
          <button type="button" class="guest-close" aria-label="关闭照片" @click="photoOpen = null">×</button>
          <div class="photo-dialog-art">
            <img :src="photoOpen.src" :alt="photoOpen.title" />
          </div>
          <p>{{ photoOpen.title }}</p>
        </div>
      </div>

      <div v-if="showreelOpen" class="guest-dialog-backdrop" @click.self="showreelOpen = false">
        <div class="photo-dialog showreel-dialog">
          <button type="button" class="guest-close" aria-label="关闭作品集预览" @click="showreelOpen = false">×</button>
          <h2>SHOWREEL · 影像集锦</h2>
          <div class="showreel-frame">
            <span>▶</span>
            <p>走着，也看着——可在此嵌入你的视频作品链接或短片播放器。</p>
          </div>
        </div>
      </div>

      <!-- Navigation (5 story acts + 6th dot to Guestbook) -->
      <nav class="story-nav" aria-label="故事章节">
        <button
          v-for="(act, index) in acts"
          :key="act.label"
          type="button"
          :data-label="act.label"
          :title="act.label"
          :class="{ selected: activeActIndex === index }"
          :aria-label="`跳到${act.label}`"
          @click="jump(index)"
        ></button>
        <button
          type="button"
          class="nav-guestbook-dot"
          data-label="访客留言板"
          title="访客留言板"
          aria-label="跳到访客留言板"
          @click="scrollToGuestbook"
        ></button>
      </nav>

      <div class="scroll-mark" :style="{ opacity: 1 - between(unit, 0, 0.3) }">
        向下滑动 <span>↓</span>
      </div>

      <div class="story-progress" :style="{ transform: `scaleX(${unit / 5})` }"></div>
    </div>
  </main>

  <GuestbookPage @back-to-top="scrollToTop" />
</template>
