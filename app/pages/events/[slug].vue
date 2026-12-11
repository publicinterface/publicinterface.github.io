<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data: event } = await useAsyncData(`event-${slug}`, () =>
  queryCollection('events').where('stem', '=', `events/${slug}`).first(),
)

if (!event.value) {
  throw createError({ statusCode: 404, statusMessage: 'Event not found', fatal: true })
}

useHead({ title: `${event.value.title} — Public Interface` })
</script>

<template>
  <article v-if="event" class="border-t border-black px-4 pt-3 md:px-6">
    <div class="grid grid-cols-[5.5rem_1fr_auto] gap-4 uppercase tracking-wide md:grid-cols-[8rem_1fr_6rem]">
      <span class="tabular-nums">{{ formatDate(event.date) }}</span>
      <h1>{{ event.title }}</h1>
      <span class="text-right">{{ event.location }}</span>
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-[8rem_1fr]">
      <NuxtLink to="/" class="uppercase tracking-wide hover:underline">← Events</NuxtLink>
      <div class="grid gap-6 lg:grid-cols-[minmax(0,40rem)_minmax(0,24rem)]">
        <NuxtImg
          :src="event.image"
          :alt="event.title"
          width="1200"
          height="1500"
          sizes="xs:100vw sm:100vw md:100vw lg:640px"
          format="webp"
          loading="eager"
          class="aspect-[4/5] w-full bg-neutral-200 object-cover"
        />
        <p class="text-base leading-relaxed">{{ event.description }}</p>
      </div>
    </div>
  </article>
</template>
