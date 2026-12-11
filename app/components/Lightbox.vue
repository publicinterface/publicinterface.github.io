<script setup lang="ts">
const { current, close } = useLightbox()
const $img = useImage()
// Fixed size so the static build can prerender it (see nitro.prerender.routes in nuxt.config.ts)
const src = computed(() => current.value && $img(current.value.src, { width: 1200, height: 1500, format: 'webp', quality: 80 }))

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(current, (img) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = img ? 'hidden' : ''
  if (img) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})

// close when navigating away
const route = useRoute()
watch(() => route.fullPath, close)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="current"
      class="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-white/40 p-4 backdrop-blur-xl md:p-12"
      role="dialog"
      aria-modal="true"
      :aria-label="current.alt"
      @click="close"
    >
      <img
        :src="src!"
        :alt="current.alt"
        width="1200"
        height="1500"
        class="h-auto max-h-full w-auto max-w-full object-contain"
      >
      <button
        type="button"
        class="absolute right-4 top-4 uppercase tracking-wide hover:underline md:right-6"
        @click.stop="close"
      >
        Close
      </button>
    </div>
  </Teleport>
</template>
