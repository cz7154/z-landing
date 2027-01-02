<script setup lang="ts">
import { ApiError, type ApiResult } from '~/api/client'
import { getCaptcha } from '~/api/pages/api-demo'

useSeoMeta({
  title: 'API 请求示例',
  description: '项目统一 API 请求封装与验证码接口示例'
})

const result = ref<ApiResult<unknown> | null>(null)
const errorMessage = ref('')
const loading = ref(false)

const formattedResult = computed(() => result.value ? JSON.stringify(result.value, null, 2) : '')

async function requestCaptcha() {
  loading.value = true
  result.value = null
  errorMessage.value = ''

  try {
    result.value = await getCaptcha()
  } catch (error: unknown) {
    errorMessage.value = error instanceof ApiError
      ? `${error.message}${error.status ? `（HTTP ${error.status}）` : ''}`
      : '请求失败，请稍后重试。'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-[70vh] bg-default py-16 text-default sm:py-24">
    <UContainer class="max-w-4xl px-6">
      <UBadge color="primary" variant="subtle" class="rounded-full">API 示例</UBadge>
      <h1 class="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">统一请求封装</h1>
      <p class="mt-4 max-w-2xl text-lg leading-8 text-muted">
        点击按钮请求验证码接口。返回值会统一包装为 <code class="rounded bg-muted px-1.5 py-0.5 text-sm">{ data, status, message }</code>；接口原始响应放在 <code class="rounded bg-muted px-1.5 py-0.5 text-sm">data</code> 中。
      </p>

      <UCard class="mt-8 rounded-2xl" :ui="{ body: 'p-6 sm:p-8' }">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 class="font-semibold">GET /api/base/captcha</h2>
            <p class="mt-1 text-sm text-muted">请求根地址可通过 NUXT_PUBLIC_API_BASE_URL 配置。</p>
          </div>
          <UButton :loading="loading" icon="i-lucide-refresh-cw" @click="requestCaptcha">
            {{ loading ? '请求中…' : '请求验证码' }}
          </UButton>
        </div>

        <UAlert
          v-if="errorMessage"
          color="error"
          variant="subtle"
          icon="i-lucide-circle-alert"
          :title="errorMessage"
          class="mt-6"
        />

        <div v-if="result" class="mt-6">
          <div class="mb-2 text-sm font-medium">统一响应</div>
          <pre class="max-h-[28rem] overflow-auto rounded-xl bg-muted p-4 text-xs leading-6"><code>{{ formattedResult }}</code></pre>
        </div>
      </UCard>
    </UContainer>
  </main>
</template>
