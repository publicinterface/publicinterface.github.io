<template>
  <header class="flex items-start justify-between gap-4 px-4 py-4 uppercase tracking-wide md:px-6">
    <nav class="flex flex-wrap gap-x-4 gap-y-1 md:gap-6">
      <NuxtLink to="/" class="font-semibold">Public Interface</NuxtLink>
      <NuxtLink to="/about" class="hover:underline" active-class="underline">Info</NuxtLink>
      <NuxtLink to="/bylaws" class="hover:underline" active-class="underline">Bylaws</NuxtLink>
    </nav>
    <NuxtLink to="/" aria-label="Public Interface — home" class="block">
      <svg width="56" height="32" viewBox="0 0 56 32" aria-hidden="true">
        <rect width="56" height="32" fill="#000" />
      </svg>
    </NuxtLink>
  </header>
</template>
