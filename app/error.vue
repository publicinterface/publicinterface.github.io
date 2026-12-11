<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>

<template>
  <div class="min-h-screen font-sans text-sm">
    <SiteHeader />
    <main class="border-t border-black px-4 py-3 uppercase tracking-wide md:px-6">
      <p>{{ error.statusCode }} — {{ error.statusMessage || 'Error' }}</p>
      <button class="mt-4 underline underline-offset-4" @click="clearError({ redirect: '/' })">← Home</button>
    </main>
    <SiteFooter />
  </div>
</template>
