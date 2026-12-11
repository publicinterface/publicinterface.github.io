<script setup lang="ts">
const email = ref('')
const submitted = ref(false)

function onSubmit() {
  // Placeholder: not wired to a newsletter service yet.
  submitted.value = true
  email.value = ''
}
</script>

<template>
  <footer class="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 md:gap-6 border-t border-black bg-white px-4 py-3 uppercase tracking-wide md:px-6">
    <form class="flex min-w-0 flex-1 items-center gap-3" @submit.prevent="onSubmit">
      <label for="newsletter-email" class="shrink-0">Newsletter:</label>
      <input
        id="newsletter-email"
        v-model="email"
        type="email"
        required
        :placeholder="submitted ? 'Thank you' : 'Email'"
        class="w-24 min-w-0 flex-1 border-b md:max-w-64 border-black bg-transparent uppercase tracking-wide outline-none placeholder:text-black/40"
      />
      <button type="submit" class="shrink-0 cursor-pointer uppercase tracking-wide hover:underline">Submit</button>
    </form>
    <a href="https://instagram.com/" target="_blank" rel="noopener" class="hover:underline">Instagram</a>
  </footer>
</template>
