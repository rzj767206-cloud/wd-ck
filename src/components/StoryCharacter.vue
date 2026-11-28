<script setup>
import { computed } from 'vue'

const props = defineProps({
  pose: { type: String, default: 'sleep' },
  frame: { type: Number, default: 0 },
  size: { type: Number, default: 0 },
  flip: { type: Boolean, default: false },
})

const sheets = {
  sleep: { file: 'act-0-wake.png', columns: 4, rows: 1, ratio: 724 / 543, label: '睡醒' },
  prepare: { file: 'act-1-prepare.png', columns: 4, rows: 2, ratio: 1, label: '整装' },
  camera: { file: 'act-2-camera.png', columns: 4, rows: 2, ratio: 1, label: '拍照' },
  walk: { file: 'act-3-walk.png', columns: 4, rows: 2, ratio: 1, label: '行走' },
  edit: { file: 'act-4-headphones.png', columns: 4, rows: 2, ratio: 1, label: '剪辑' },
  wave: { file: 'act-5-wave.png', columns: 4, rows: 2, ratio: 1, label: '挥手' },
  pickup: { file: 'act-pickup-v2.png', columns: 4, rows: 2, ratio: 1, label: '被拎起来' },
}

const sheet = computed(() => sheets[props.pose] || sheets.prepare)
const imageStyle = computed(() => {
  const frame = Math.max(0, Math.min(sheet.value.columns * sheet.value.rows - 1, Math.floor(props.frame)))
  const column = frame % sheet.value.columns
  const row = Math.floor(frame / sheet.value.columns)
  return {
    ...(props.size ? { width: `${props.size}px`, height: `${props.size * sheet.value.ratio}px` } : { aspectRatio: `${1 / sheet.value.ratio}` }),
    backgroundImage: `url(/character-actions/${sheet.value.file})`,
    backgroundSize: `${sheet.value.columns * 100}% ${sheet.value.rows * 100}%`,
    backgroundPosition: `${column * 100 / (sheet.value.columns - 1)}% ${sheet.value.rows === 1 ? 0 : row * 100 / (sheet.value.rows - 1)}%`,
    transform: props.flip ? 'scaleX(-1)' : 'none',
  }
})
</script>

<template>
  <span class="story-character" role="img" :aria-label="`同一位主角：${sheet.label}，第 ${Math.floor(frame) + 1} 帧`">
    <span class="story-character-sprite" :style="imageStyle" />
  </span>
</template>

<style scoped>
.story-character { display: block; position: absolute; pointer-events: none; will-change: transform; }
.story-character-sprite { display: block; width: 100%; height: 100%; background-repeat: no-repeat; will-change: background-position, transform; }
</style>
