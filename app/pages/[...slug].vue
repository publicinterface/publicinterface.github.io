<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(`page-${route.path}`, () =>
  queryCollection('pages').path(route.path).first(),
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useHead({ title: `${page.value.title} — Public Interface` })
</script>

<template>
  <article class="px-2 pb-6 pt-2 md:px-3">
    <div class="prose-pi max-w-2xl">
      <ContentRenderer v-if="page" :value="page" />
    </div>
  </article>
</template>
