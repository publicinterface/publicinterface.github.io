<script setup lang="ts">
const { data: events } = await useAsyncData('events', () =>
  queryCollection('events').order('date', 'DESC').all(),
)
</script>

<template>
  <section>
    <!-- no bottom border: the fixed footer's top border closes the list -->
    <EventRow
      v-for="(event, i) in events"
      :key="event.id"
      :slug="eventSlug(event.stem)"
      :title="event.title"
      :date="event.date"
      :location="event.location"
      :image="event.image"
      :default-open="i === 0"
      :eager="i === 0"
    />
  </section>
</template>
