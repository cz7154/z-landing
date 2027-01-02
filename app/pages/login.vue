<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { ApiError } from '~/api/client'
import { getLoginCaptcha } from '~/api/pages/login'

definePageMeta({
  layout: 'auth'
})

useSeoMeta({
  title: 'Login',
  description: 'Login to your account to continue'
})

const toast = useToast()
const picPath = ref('')
const captchaId = ref('')
const fields = [{
  name: 'email',
  type: 'text' as const,
  label: 'Email',
  placeholder: 'Enter your email',
  required: true
}, {
  name: 'password',
  label: 'Password',
  type: 'password' as const,
  placeholder: 'Enter your password'
},
  // {
  //   name: 'otp',
  //   type: 'otp',
  //   label: '验证码',
  //   length: 6,
  //   placeholder: '○'
  // },
  {
  name: 'captcha',
  label: '验证码',
  type: 'captcha' as const,
  placeholder: 'Enter your verification code'
}, {
  name: 'remember',
  label: 'Remember me',
  type: 'checkbox' as const
}]

const providers = [{
  label: 'Google',
  icon: 'i-simple-icons-google',
  onClick: () => {
    toast.add({ title: 'Google', description: 'Login with Google' })
  }
}, {
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  onClick: () => {
    toast.add({ title: 'GitHub', description: 'Login with GitHub' })
  }
}]

const schema = z.object({
  email: z.email('Invalid email'),
  password: z.string().min(8, 'Must be at least 8 characters')
})

type Schema = z.output<typeof schema>

function onSubmit(payload: FormSubmitEvent<Schema>) {
  console.log('Submitted', payload)
}

const errorMessage = ref('')
const loading = ref(false)

function getCaptchaImageSource(path: string) {
  if (/^(data:image\/|blob:)/i.test(path)) {
    return path
  }

  if (/^https?:\/\//i.test(path)) {
    const imageUrl = new URL(path)
    return `/api/backend${imageUrl.pathname}${imageUrl.search}${imageUrl.hash}`
  }

  if (path.startsWith('/api/backend/')) {
    return path
  }

  return `/api/backend/${path.replace(/^\/+/, '')}`
}

async function requestCaptcha() {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await getLoginCaptcha()
    const payload = response.data
    const imagePath = payload.data?.picPath

    if (Number(payload.code) !== 0 || !imagePath) {
      throw new ApiError(payload.message || payload.msg || '验证码响应缺少图片地址', response.status, payload)
    }

    captchaId.value = payload.data?.captchaId || ''
    picPath.value = getCaptchaImageSource(imagePath)
  } catch (error: unknown) {
    picPath.value = ''
    errorMessage.value = error instanceof ApiError
      ? `${error.message}${error.status ? `（HTTP ${error.status}）` : ''}`
      : '请求失败，请稍后重试。'
  } finally {
    loading.value = false
  }
}

onMounted(requestCaptcha)

function onCaptchaImageError() {
  picPath.value = ''
  errorMessage.value = '验证码图片加载失败，请点击重试。'
}
</script>

<template>
    <!-- :providers="providers" -->
  <UAuthForm
    :fields="fields"
    :schema="schema"
  
    title="Welcome back"
    icon="i-lucide-lock"
    @submit="onSubmit"
  >
    <template #description>
      Don't have an account? <ULink
        to="/signup"
        class="text-primary font-medium"
      >Sign up</ULink>.
    </template>

    <template #password-hint>
      <ULink
        to="/"
        class="text-primary font-medium"
        tabindex="-1"
      >Forgot password?</ULink>
    </template>
        <template #captcha-field="{ state, field }">
      <div class="flex items-center gap-3">
        <UInput
          v-model="state[field.name]"
          :placeholder="field.placeholder"
          class="flex-1"
        />

        <!-- <img
          :src="picPath"
          class="w-[120px] h-10 rounded-md cursor-pointer object-cover"
          alt="验证码"
          :aria-busy="loading"
          @click="requestCaptcha"
          @error="onCaptchaImageError"
        />
        <span v-if="errorMessage" class="text-sm text-error">{{ errorMessage }}</span> -->

          <div class="relative w-[120px] h-10 border rounded-md overflow-hidden">
    <!-- Loading -->
    <div
      v-if="loading"
      class="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800"
    >
      <UIcon
        name="i-lucide-loader-circle"
        class="size-5 animate-spin text-primary"
      />
    </div>

    <!-- 验证码图片 -->
    <img
      :src="picPath"
      class="w-full h-full object-cover cursor-pointer"
      @load="loading = false"
      @error="loading = false"
      @click="requestCaptcha"
       alt="验证码"
    />

  </div>
      </div>
    </template>

    <template #footer>
      By signing in, you agree to our <ULink
        to="/"
        class="text-primary font-medium"
      >Terms of Service</ULink>.
    </template>
  </UAuthForm>
</template>
