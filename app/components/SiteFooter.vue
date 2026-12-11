<script setup lang="ts">
import { z } from 'zod'
import { toTypedSchema } from '@vee-validate/zod'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const schema = toTypedSchema(
  z.object({
    email: z
      .string({ required_error: 'Please enter your email' })
      .trim()
      .min(1, 'Please enter your email')
      .email('Please enter a valid email address'),
  }),
)

const { defineField, handleSubmit, errors, submitCount, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { email: '' },
})

// Validate on submit first, then live while the user corrects the value.
const [email, emailAttrs] = defineField('email', () => ({
  validateOnModelUpdate: submitCount.value > 0,
  validateOnBlur: false,
}))

const status = ref<Status>('idle')
let resetTimer: ReturnType<typeof setTimeout> | undefined

/**
 * Mock newsletter API. Not wired to a real service yet.
 * Any address containing "fail" (e.g. fail@example.com) simulates a server error.
 */
function mockSubscribe(address: string) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(() => (address.includes('fail') ? reject(new Error('mock failure')) : resolve()), 1400),
  )
}

const onSubmit = handleSubmit(async ({ email: address }) => {
  clearTimeout(resetTimer)
  status.value = 'submitting'
  try {
    await mockSubscribe(address)
    status.value = 'success'
    resetForm()
  }
  catch {
    status.value = 'error'
  }
  resetTimer = setTimeout(() => { if (status.value !== 'submitting') status.value = 'idle' }, 5000)
})

// Typing again clears a previous success/failure message.
watch(email, (value) => {
  if (value && (status.value === 'success' || status.value === 'error')) status.value = 'idle'
})

const message = computed<{ text: string, tone: 'error' | 'ok' } | null>(() => {
  if (errors.value.email) return { text: errors.value.email, tone: 'error' }
  if (status.value === 'error') return { text: 'Could not subscribe. Please try again.', tone: 'error' }
  if (status.value === 'success') return { text: 'Thank you — you are subscribed.', tone: 'ok' }
  return null
})

const submitting = computed(() => status.value === 'submitting')

// Expose the fixed footer's exact height as --footer-h so <main> reserves exactly that much space.
const footerEl = ref<HTMLElement>()
let observer: ResizeObserver | undefined
onMounted(() => {
  const set = () => document.documentElement.style.setProperty('--footer-h', `${footerEl.value!.offsetHeight}px`)
  observer = new ResizeObserver(set)
  observer.observe(footerEl.value!)
  set()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <footer ref="footerEl" class="fixed inset-x-0 bottom-0 z-40 border-t border-black bg-white px-2 pt-3 uppercase tracking-wide md:px-3">
    <div class="flex items-start justify-between gap-4 md:gap-6">
      <form class="flex min-w-0 flex-1 items-start gap-3" novalidate @submit.prevent="onSubmit">
        <label for="newsletter-email" class="shrink-0">Newsletter:</label>

        <div class="flex min-w-0 flex-1 flex-col md:max-w-72">
          <div class="relative">
            <input
              id="newsletter-email"
              v-model="email"
              v-bind="emailAttrs"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="Email"
              :disabled="submitting"
              :aria-invalid="!!errors.email"
              aria-describedby="newsletter-message"
              class="w-full min-w-0 border-b bg-transparent uppercase tracking-wide outline-none placeholder:text-black/40 disabled:opacity-40"
              :class="errors.email || status === 'error' ? 'border-red-600' : 'border-black'"
            >
            <!-- indeterminate progress line while submitting -->
            <span v-if="submitting" class="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 overflow-hidden" aria-hidden="true">
              <span class="pi-progress absolute inset-y-0 w-1/3 bg-black" />
            </span>
          </div>

          <!-- Reserved fixed-height slot so messages never shift the layout -->
          <p
            id="newsletter-message"
            v-auto-animate="{ duration: 180 }"
            class="relative h-5 whitespace-nowrap pt-1 text-[11px] leading-4 normal-case tracking-normal"
            aria-live="polite"
          >
            <span
              v-if="message"
              :key="message.text"
              class="block"
              :class="message.tone === 'error' ? 'text-red-600' : 'text-black'"
            >{{ message.text }}</span>
          </p>
        </div>

        <button
          type="submit"
          :disabled="submitting"
          class="w-20 shrink-0 cursor-pointer text-left uppercase tracking-wide hover:underline disabled:cursor-wait disabled:no-underline"
        >
          <span v-if="submitting">Sending<span class="pi-dots" aria-hidden="true" /></span>
          <span v-else-if="status === 'success'">Done ✓</span>
          <span v-else>Submit</span>
        </button>
      </form>

      <a href="https://www.instagram.com/public.interface" target="_blank" rel="noopener" class="shrink-0 hover:underline">Instagram</a>
    </div>
  </footer>
</template>
