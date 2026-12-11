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
  <article class="border-t border-black px-4 pb-16 pt-6 md:px-6">
    <div class="prose-pi max-w-2xl md:ml-[9rem]">
      <ContentRenderer v-if="page" :value="page" />
    </div>
  </article>
</template>
