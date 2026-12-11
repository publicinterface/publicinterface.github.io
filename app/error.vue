<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>

<template>
  <div class="font-sans text-sm">
    <SiteHeader />
    <main class="px-2 py-3 uppercase tracking-wide md:px-3">
      <p>{{ error.statusCode }} — {{ error.statusMessage || 'Error' }}</p>
      <button class="mt-4 underline underline-offset-4" @click="clearError({ redirect: '/' })">← Home</button>
    </main>
    <SiteFooter />
  </div>
</template>
