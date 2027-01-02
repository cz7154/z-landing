<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const { open: searchOpen } = useContentSearch()

const open = ref(false)

const isDocs = computed(() => route.path === '/docs' || route.path.startsWith('/docs/'))

// Both modals portal to `body` with no z-index, so after a client-side layout
// change the menu can end up painted over the search
watch(searchOpen, (value) => {
  if (value) {
    open.value = false
  }
})

const items = computed(() => [
//   {
//   label: 'Index',
//   to: '/'
// },
 {
  label: '首页',
  to: '/'
},
 {
  label: 'Docs',
  to: '/docs',
  active: isDocs.value
},
 {
  label: '价格',
  to: '/pricing'
}, {
  label: '防诈骗',
  to: '/anti-fraud'
}
, {
  label: 'Blog',
  to: '/blog'
}, {
  label: 'Changelog',
  to: '/changelog'
}
// , {
//   label: 'api-demo',
//   to: '/api-demo'
// }
])
</script>

<template>
  <UHeader v-model:open="open">
    <template #left>
      <NuxtLink to="/" class="focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1">
        <!-- <AppLogo class="w-auto h-6 shrink-0" /> -->
        <!-- <UIcon name="/assets/img/appicon.png" class="size-5" /> -->
        <div class="flex flex-center ms-2 text-lg font-semibold tracking-tight">
          <img src="/img/appicon.png" alt="App Icon" class="size-5 mt-1 shrink-0" />
          <div class="ms-2 text-lg font-semibold tracking-tight">z-connect</div>
        </div>
      </NuxtLink>

      <!-- <TemplateMenu /> -->
    </template>

    <UNavigationMenu :items="items" variant="link" />

    <template #right>
      <UColorModeButton />

      <UContentSearchButton class="lg:hidden" />

      <UButton icon="i-lucide-log-in" color="neutral" variant="ghost" to="/login" class="lg:hidden" />

      <UButton label="登录" color="neutral" variant="outline" to="/login" class="hidden lg:inline-flex" />

      <!-- <UButton label="Sign up" color="neutral" trailing-icon="i-lucide-arrow-right" class="hidden lg:inline-flex"
        to="/signup" /> -->
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />

      <template v-if="isDocs">
        <USeparator class="my-6" />

        <UContentNavigation :navigation="navigation" highlight />
      </template>

      <USeparator class="my-6" />

      <UButton label="Sign in" color="neutral" variant="subtle" to="/login" block class="mb-3" />
      <UButton label="Sign up" color="neutral" to="/signup" block />
    </template>
  </UHeader>
</template>
