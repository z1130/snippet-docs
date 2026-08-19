<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
  title: { type: String, default: '效果预览' },
})

const isDark = ref(false)

let observer = null

function updateSiteTheme() {
  isDark.value = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
}

onMounted(() => {
  updateSiteTheme()
  observer = new MutationObserver(updateSiteTheme)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="demo-box" :class="{ 'is-dark': isDark }">
    <div class="demo-box__label">{{ title }}</div>
    <div class="demo-box__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.demo-box {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  margin: 16px 0;
}

.demo-box__label {
  padding: 6px 12px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.demo-box__content {
  padding: 20px;
  line-height: normal;
  background-color: var(--vp-c-bg);
}
</style>
