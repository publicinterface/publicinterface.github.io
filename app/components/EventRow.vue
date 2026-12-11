<script setup lang="ts">
const props = defineProps<{
  slug: string
  title: string
  date: string
  location: string
  image: string
  description: string
  defaultOpen?: boolean
  eager?: boolean
}>()

const open = ref(!!props.defaultOpen)
const panelId = `event-panel-${props.slug}`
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

    <div
      :id="panelId"
      class="grid transition-[grid-template-rows] duration-500 ease-out"
      :class="open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      :inert="!open || undefined"
    >
      <div class="overflow-hidden">
        <div class="grid gap-4 px-4 pb-6 pt-1 md:grid-cols-[8rem_1fr_6rem] md:px-6">
          <div class="hidden md:block" />
          <div class="flex flex-col gap-4 md:flex-row md:items-end md:gap-6">
            <NuxtLink :to="`/events/${slug}`" class="block w-full max-w-md shrink-0">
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
            </NuxtLink>
            <div class="max-w-sm">
              <p class="mb-3 leading-relaxed">{{ description }}</p>
              <NuxtLink :to="`/events/${slug}`" class="uppercase tracking-wide underline underline-offset-4 hover:no-underline">
                View →
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
