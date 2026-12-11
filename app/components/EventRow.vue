<script setup lang="ts">
const props = defineProps<{
  slug: string
  title: string
  date: string
  location: string
  image: string
  defaultOpen?: boolean
  eager?: boolean
}>()

const open = ref(!!props.defaultOpen)
const panelId = `event-panel-${props.slug}`
const lightbox = useLightbox()
</script>

<template>
  <article class="border-t border-black">
    <button
      type="button"
      class="grid w-full cursor-pointer grid-cols-[5.5rem_1fr_auto] gap-4 px-4 py-3 text-left uppercase tracking-wide hover:bg-black hover:text-white md:grid-cols-[8rem_1fr_6rem] md:px-6"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="open = !open"
    >
      <span class="tabular-nums">{{ formatDate(date) }}</span>
      <span>{{ title }}</span>
      <span class="text-right">{{ location }}</span>
    </button>

    <div v-show="open" :id="panelId" class="grid px-4 pb-6 pt-1 md:grid-cols-[8rem_1fr] md:gap-4 md:px-6">
      <div class="hidden md:block" />
      <button
        type="button"
        class="block w-full max-w-md cursor-zoom-in"
        :aria-label="`Enlarge image: ${title}`"
        @click="lightbox.open({ src: image, alt: title })"
      >
        <NuxtImg
          :src="image"
          :alt="title"
          width="800"
          height="1000"
          sizes="xs:100vw sm:100vw md:448px"
          format="webp"
          :loading="eager ? 'eager' : 'lazy'"
          class="aspect-[4/5] w-full bg-neutral-200 object-cover"
        />
      </button>
    </div>
  </article>
</template>
