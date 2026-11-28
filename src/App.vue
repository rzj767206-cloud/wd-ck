<script setup>
import { ref } from 'vue'
import WelcomeCover from './components/WelcomeCover.vue'
import StoryWorld from './StoryWorld.vue'

const entered = ref(false)
</script>

<template>
  <WelcomeCover v-if="!entered" @enter="entered = true" />
  <StoryWorld />
</template>
