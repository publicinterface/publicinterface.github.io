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
  <!-- The whole row toggles; the title button gives keyboard access (its click bubbles here). -->
  <article
    class="flex cursor-pointer border-t border-black uppercase tracking-wide first:border-t-0"
    @click="open = !open"
  >
    <!-- Date column: full-height vertical rule on the right -->
    <div class="w-24 shrink-0 border-r border-black py-3 pl-4 pr-2 tabular-nums md:w-36 md:pl-6">
      {{ formatDate(date) }}
    </div>

    <!-- Title + image column -->
    <div class="min-w-0 flex-1 px-3 py-3">
      <button
        type="button"
        class="block w-full cursor-pointer text-left uppercase tracking-wide"
        :aria-expanded="open"
        :aria-controls="panelId"
      >
        {{ title }}
      </button>
      <div v-show="open" :id="panelId" class="pb-3 pt-3">
        <button
          type="button"
          class="block w-full max-w-md cursor-pointer"
          :aria-label="`Enlarge image: ${title}`"
          @click.stop="lightbox.open({ src: image, alt: title })"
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
    </div>

    <!-- Location column: full-height vertical rule on the left -->
    <div class="w-20 shrink-0 border-l border-black py-3 pl-2 pr-4 text-right md:w-28 md:pr-6">
      {{ location }}
    </div>
  </article>
</template>
