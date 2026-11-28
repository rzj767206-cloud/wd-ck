<script setup>
import { computed } from 'vue'

const sheets = [
  { name: '起床整装', file: 'act-1-prepare.png' },
  { name: '举机拍摄', file: 'act-2-camera.png' },
  { name: '街拍行走', file: 'act-3-walk.png' },
  { name: '戴耳机剪辑', file: 'act-4-headphones.png' },
  { name: '挥手收尾', file: 'act-5-wave.png' },
]

const props = defineProps({
  act: { type: Number, default: 1 },
  progress: { type: Number, default: 0 },
  size: { type: [Number, String], default: 250 },
})

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const action = computed(() => sheets[clamp(Math.trunc(props.act || 1), 1, 5) - 1])
const frame = computed(() => Math.min(7, Math.floor(clamp(props.progress || 0, 0, 1) * 8)))
const dimension = computed(() => typeof props.size === 'number' ? `${props.size}px` : props.size)

const spriteStyle = computed(() => ({
  width: dimension.value,
  height: dimension.value,
  backgroundImage: `url(/character-actions/${action.value.file})`,
  backgroundSize: '400% 200%',
  backgroundPosition: `${(frame.value % 4) * 100 / 3}% ${Math.floor(frame.value / 4) * 100}%`,
}))
</script>

<template>
  <span
    class="scroll-character"
    :style="spriteStyle"
    role="img"
    :aria-label="`主角：${action.name}，第 ${frame + 1} 帧`"
  />
</template>

<style scoped>
.scroll-character {
  display: block;
  flex: none;
  aspect-ratio: 1;
  background-repeat: no-repeat;
  /* Intentionally no opacity or background-position transition: scroll selects a real pose. */
}
</style>
