<script setup lang="ts">
const { data: page } = await useAsyncData('pricing', () => queryCollection('pricing').first())

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

defineOgImage('Saas', { title, description })

type PlanId = 'shared' | 'dedicated'

const selectedPlanId = ref<PlanId>('shared')
const planItems = [
  {
    label: '共享',
    value: 'shared'
  },
  {
    label: '独享',
    value: 'dedicated'
  }
]

const billingTerms = [
  { key: 'month', label: '月付', detail: '按月付款' },
  { key: 'halfYear', label: '半年付', detail: '一次支付 6 个月' },
  { key: 'year', label: '年付', detail: '一次支付 12 个月' }
] as const

const selectedPlan = computed(() => page.value?.plans.find(plan => plan.id === selectedPlanId.value))
</script>

<template>
  <div v-if="page && selectedPlan">
    <UPageHero
      :title="page.title"
      :description="page.description"
    />

    <UContainer class="pb-16">
      <div class="mx-auto max-w-5xl">
        <div class="flex justify-center">
          <UTabs
            v-model="selectedPlanId"
            :items="planItems"
            color="primary"
            size="md"
            class="w-full max-w-md"
            :ui="{
              list: 'rounded-full',
              indicator: 'rounded-full',
              trigger: 'w-1/2 justify-center'
            }"
          />
        </div>

        <UCard class="mt-8" :ui="{ body: 'px-6 py-5 sm:px-8 sm:py-6' }">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="text-xl font-semibold text-highlighted">{{ selectedPlan.title }}</h2>
              <p class="mt-1 text-muted">{{ selectedPlan.description }}</p>
            </div>
            <UBadge color="primary" variant="subtle" class="w-fit">{{ selectedPlan.id === 'shared' ? '共享节点' : '专属 IP' }}</UBadge>
          </div>
          <ul class="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li v-for="feature in selectedPlan.features" :key="feature" class="flex items-center gap-2">
              <UIcon name="i-lucide-check" class="size-4 text-primary" />
              {{ feature }}
            </li>
          </ul>
        </UCard>

        <div class="mt-8 grid gap-5 md:grid-cols-3">
          <UCard v-for="term in billingTerms" :key="term.key" class="flex flex-col">
            <div class="text-sm font-medium text-muted">{{ term.label }}</div>
            <div class="mt-3 flex items-baseline gap-2">
              <span class="text-3xl font-bold tracking-tight text-highlighted">{{ selectedPlan.price[term.key] }}</span>
              <span class="text-sm text-muted">{{ term.detail }}</span>
            </div>
            <p class="mt-2 text-sm text-muted">{{ selectedPlan.title }} · {{ term.label }}</p>
            <USeparator class="my-5" />
            <dl class="space-y-3 text-sm">
              <div class="flex items-center justify-between gap-3">
                <dt class="text-muted">节点数量</dt>
                <dd class="font-medium text-highlighted">{{ selectedPlan.nodes[term.key] }} 个</dd>
              </div>
              <div class="flex items-center justify-between gap-3">
                <dt class="text-muted">每月流量(30天后自动重置)</dt>
                <dd class="font-medium text-highlighted">{{ selectedPlan.traffic[term.key] }}</dd>
              </div>
            </dl>
            <UButton :to="{ path: selectedPlan.button.to || '/signup', query: { plan: selectedPlan.id, term: term.key } }" block class="mt-6">
              选择此周期
            </UButton>
          </UCard>
        </div>
      </div>
    </UContainer>

    <UPageSection
      :title="page.faq.title"
      :description="page.faq.description"
    >
      <UAccordion
        :items="page.faq.items"
        :unmount-on-hide="false"
        :default-value="['0']"
        type="multiple"
        class="max-w-3xl mx-auto"
        :ui="{
          trigger: 'text-base text-highlighted',
          body: 'text-base text-muted'
        }"
      />
    </UPageSection>
  </div>
</template>
