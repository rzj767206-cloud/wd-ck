<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  mode: { type: String, default: 'prop' }, // 'prop' | 'hero'
  bubble: { type: String, default: '' },
})

const emit = defineEmits(['dragChange', 'dizzyChange'])

const bubbles = ['诶？！', '别晃啦~', '轻点儿拎~', '放我下来！', '飞起来啦 ✦', '相机别掉了！']

const innerEl = ref(null)
const dragging = ref(false)
const elevated = ref(false)
const bubbleText = ref('')
const shadowStyle = ref({ opacity: 0, transform: 'translateX(-50%) scale(1)' })

const isHero = computed(() => props.mode === 'hero')

const st = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  prevX: 0,
  prevY: 0,
  prevVx: 0,
  prevVy: 0,
  rot: 0,
  vrot: 0,
  sx: 1,
  sy: 1,
  vsx: 0,
  vsy: 0,
  dragging: false,
  pointerId: null,
  startX: 0,
  startY: 0,
  originX: 0,
  originY: 0,
  moved: false,
  justDragged: false,
  landedPulse: false,
  shakeEnergy: 0,
  isDizzy: false,
}

let rafId = 0
let lastBubbleIdx = -1

function startLoop() {
  if (!rafId) rafId = requestAnimationFrame(step)
}

function updateHeroShadow() {
  if (!isHero.value) return
  const dist = Math.hypot(st.x, st.y)
  const liftHeight = Math.max(0, -st.y)
  const lift = Math.min(1, liftHeight / 260)
  const visible = st.dragging || dist > 2
  const scale = Math.max(0.32, 1 - lift * 0.62)
  const opacity = visible ? Math.max(0.14, 0.45 - lift * 0.28) : 0
  shadowStyle.value = {
    opacity: opacity.toFixed(3),
    transform: `translate3d(calc(-50% + ${st.x.toFixed(1)}px), 0, 0) scale(${scale.toFixed(3)})`,
  }
}

function step() {
  const hero = isHero.value

  if (st.dragging) {
    const frameVx = st.x - st.prevX
    const frameVy = st.y - st.prevY
    const frameAx = frameVx - st.prevVx
    st.prevX = st.x
    st.prevY = st.y
    st.prevVx = frameVx
    st.prevVy = frameVy

    if (hero) {
      // Real 2nd-order damped pendulum physics anchored at the collar:
      // pulling right (+vx/+ax) leaves the body lagging left (+deg clockwise)
      const torque = frameAx * 0.58 + frameVx * 0.25
      const gravity = -st.rot * 0.085
      st.vrot = (st.vrot + torque + gravity) * 0.89
      st.rot += st.vrot

      if (st.rot > 72) {
        st.rot = 72
        st.vrot *= -0.35
      } else if (st.rot < -72) {
        st.rot = -72
        st.vrot *= -0.35
      }

      const swingStretch = Math.min(0.085, Math.abs(st.rot) / 850 + Math.hypot(frameVx, frameVy) / 550)
      const targetSx = 0.95 - swingStretch * 0.45
      const targetSy = 1.06 + swingStretch
      st.sx += (targetSx - st.sx) * 0.22
      st.sy += (targetSy - st.sy) * 0.22

      // Track vigorous shaking to trigger dizzy (@_@) mode
      const intensity = Math.abs(frameVx) * 0.32 + Math.abs(frameAx) * 0.22 + (Math.abs(st.rot) > 30 ? (Math.abs(st.rot) - 30) * 0.28 : 0)
      if (intensity > 5.5) {
        st.shakeEnergy = Math.min(100, st.shakeEnergy + intensity * 0.55)
      } else {
        st.shakeEnergy = Math.max(0, st.shakeEnergy - 0.85)
      }
      if (!st.isDizzy && st.shakeEnergy >= 46) {
        st.isDizzy = true
        emit('dizzyChange', true)
      }
    } else {
      const targetRot = Math.max(-22, Math.min(22, frameVx * 0.7))
      st.rot += (targetRot - st.rot) * 0.22
      st.sx += (1.05 - st.sx) * 0.22
      st.sy += (1.05 - st.sy) * 0.22
    }
    st.vx *= 0.65
    st.vy *= 0.65
  } else {
    // Gentle spring back to origin
    const k = hero ? 0.055 : 0.048
    const damp = hero ? 0.82 : 0.84
    st.vx = (st.vx - st.x * k) * damp
    st.vy = (st.vy - st.y * k) * damp
    const prevX = st.x
    st.x += st.vx
    st.y += st.vy

    const frameVx = st.x - prevX
    const frameAx = frameVx - st.prevVx
    st.prevX = st.x
    st.prevY = st.y
    st.prevVx = frameVx
    st.prevVy = st.vy

    if (hero) {
      // Carry pendulum momentum smoothly during flight back home
      const torque = frameAx * 0.35 + frameVx * 0.14
      const gravity = -st.rot * 0.11
      st.vrot = (st.vrot + torque + gravity) * 0.84
      st.rot += st.vrot
      if (st.rot > 72) { st.rot = 72; st.vrot *= -0.3 }
      else if (st.rot < -72) { st.rot = -72; st.vrot *= -0.3 }
    } else {
      const rotTarget = frameVx * 0.45
      st.vrot = (st.vrot + (rotTarget - st.rot) * 0.14) * 0.78
      st.rot += st.vrot
    }

    // Trigger cute landing squash-and-stretch once hero nears home
    if (hero && !st.landedPulse && Math.hypot(st.x, st.y) < 16 && Math.hypot(st.vx, st.vy) > 1.5) {
      st.landedPulse = true
      st.vsx += 0.055
      st.vsy -= 0.065
      st.shakeEnergy = 0
      if (st.isDizzy) {
        st.isDizzy = false
        emit('dizzyChange', false)
      }
      emit('dragChange', false)
    }

    // Spring scale back to (1, 1)
    st.vsx = (st.vsx + (1 - st.sx) * 0.18) * 0.74
    st.vsy = (st.vsy + (1 - st.sy) * 0.18) * 0.74
    st.sx += st.vsx
    st.sy += st.vsy
  }

  if (innerEl.value) {
    innerEl.value.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotate(${st.rot.toFixed(2)}deg) scale(${st.sx.toFixed(3)}, ${st.sy.toFixed(3)})`
  }
  updateHeroShadow()

  const settled =
    !st.dragging &&
    Math.abs(st.x) < 0.15 &&
    Math.abs(st.y) < 0.15 &&
    Math.abs(st.vx) < 0.15 &&
    Math.abs(st.vy) < 0.15 &&
    Math.abs(st.rot) < 0.15 &&
    Math.abs(st.vrot) < 0.15 &&
    Math.abs(st.sx - 1) < 0.004 &&
    Math.abs(st.sy - 1) < 0.004

  if (settled) {
    st.x = 0; st.y = 0; st.vx = 0; st.vy = 0
    st.rot = 0; st.vrot = 0; st.sx = 1; st.sy = 1; st.vsx = 0; st.vsy = 0
    if (innerEl.value) innerEl.value.style.transform = ''
    elevated.value = false
    st.shakeEnergy = 0
    if (st.isDizzy) {
      st.isDizzy = false
      emit('dizzyChange', false)
    }
    emit('dragChange', false)
    updateHeroShadow()
    rafId = 0
    return
  }

  rafId = requestAnimationFrame(step)
}

function attachWindowListeners() {
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function detachWindowListeners() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
}

function onPointerDown(e) {
  // Ignore right-click
  if (e.button && e.button !== 0) return
  st.dragging = true
  st.moved = false
  st.justDragged = false
  st.landedPulse = false
  st.pointerId = e.pointerId
  st.startX = e.clientX
  st.startY = e.clientY
  st.originX = st.x
  st.originY = st.y
  st.prevX = st.x
  st.prevY = st.y
  st.prevVx = 0
  st.prevVy = 0
  st.vx = 0
  st.vy = 0
  st.shakeEnergy = 0
  st.isDizzy = false
  attachWindowListeners()
}

function onPointerMove(e) {
  if (!st.dragging || e.pointerId !== st.pointerId) return
  const dx = e.clientX - st.startX
  const dy = e.clientY - st.startY
  if (!st.moved && Math.hypot(dx, dy) > 6) {
    st.moved = true
    dragging.value = true
    elevated.value = true
    emit('dragChange', true)
    if (isHero.value) {
      let idx = Math.floor(Math.random() * bubbles.length)
      if (idx === lastBubbleIdx) idx = (idx + 1) % bubbles.length
      lastBubbleIdx = idx
      bubbleText.value = bubbles[idx]
    }
    startLoop()
  }
  if (!st.moved) return
  const nextX = st.originX + dx
  const nextY = st.originY + dy
  st.vx = nextX - st.x
  st.vy = nextY - st.y
  st.x = nextX
  st.y = nextY
}

function onPointerUp(e) {
  if (!st.dragging || e.pointerId !== st.pointerId) return
  st.dragging = false
  dragging.value = false
  detachWindowListeners()
  if (st.moved) {
    st.justDragged = true
    bubbleText.value = ''
    startLoop()
    setTimeout(() => { st.justDragged = false }, 80)
  }
}

function onClickCapture(e) {
  if (st.justDragged) {
    e.preventDefault()
    e.stopPropagation()
  }
}

onBeforeUnmount(() => {
  detachWindowListeners()
  cancelAnimationFrame(rafId)
})
</script>

<template>
  <div
    class="spring-drag-root"
    :class="{ 'is-hero': isHero, 'is-dragging': dragging, 'is-elevated': elevated }"
    @pointerdown="onPointerDown"
    @click.capture="onClickCapture"
  >
    <!-- Ground shadow left behind when lifting the hero -->
    <span v-if="isHero" class="hero-lift-shadow" :style="shadowStyle" aria-hidden="true"></span>

    <div ref="innerEl" class="spring-drag-inner">
      <Transition name="bubble-pop" mode="out-in">
        <span
          v-if="isHero && dragging && (props.bubble || bubbleText)"
          :key="props.bubble || bubbleText"
          class="hero-pickup-bubble"
          aria-hidden="true"
        >
          {{ props.bubble || bubbleText }}
        </span>
      </Transition>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.spring-drag-root {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
  cursor: grab;
}
.spring-drag-root.is-dragging {
  cursor: grabbing;
}
.spring-drag-inner {
  position: relative;
  width: 100%;
  height: 100%;
  will-change: transform;
  transform-origin: 50% 50%;
  transition: filter .2s ease;
}
.spring-drag-root.is-hero .spring-drag-inner {
  /* Anchor right at the pinched collar tip so shaking swings the body like a real hanging doll */
  transform-origin: 50% 9%;
}
.spring-drag-root.is-dragging .spring-drag-inner {
  filter: drop-shadow(0 16px 18px rgba(0, 0, 0, .28));
}

.hero-lift-shadow {
  position: absolute;
  left: 50%;
  bottom: 4%;
  width: 52%;
  height: 14px;
  border-radius: 50%;
  background: rgba(24, 18, 16, .55);
  filter: blur(4px);
  pointer-events: none;
  will-change: transform, opacity;
}

.hero-pickup-bubble {
  position: absolute;
  left: 50%;
  top: -34px;
  transform: translateX(-50%);
  padding: 5px 12px;
  border-radius: 999px;
  border: 2.5px solid #3b2c26;
  background: #fff8e6;
  color: #3f2f29;
  font-family: "ZCOOL KuaiLe", "Caveat", "Segoe Print", "KaiTi", cursive;
  font-size: 14px;
  white-space: nowrap;
  box-shadow: 0 4px 0 rgba(59, 44, 38, .25);
  pointer-events: none;
  z-index: 5;
}
.hero-pickup-bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 9px;
  height: 9px;
  background: #fff8e6;
  border-right: 2.5px solid #3b2c26;
  border-bottom: 2.5px solid #3b2c26;
  transform: translateX(-50%) rotate(45deg);
}

.bubble-pop-enter-active,
.bubble-pop-leave-active {
  transition: opacity .16s ease, transform .18s cubic-bezier(.34, 1.56, .64, 1);
}
.bubble-pop-enter-from,
.bubble-pop-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(8px) scale(.85);
}
</style>
