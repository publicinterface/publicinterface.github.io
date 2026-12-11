<script setup lang="ts">
const { data: events } = await useAsyncData('events', () =>
  queryCollection('events').order('date', 'DESC').all(),
)
</script>

<template>
  <section class="border-b border-black">
    <EventRow
      v-for="(event, i) in events"
      :key="event.id"
      :slug="eventSlug(event.stem)"
      :title="event.title"
      :date="event.date"
      :location="event.location"
      :image="event.image"
      :description="event.description"
      :default-open="i < 10"
      :eager="i < 2"
    />
  </section>
</template>
