<script setup lang="ts">
const features = [
  {
    icon: 'i-lucide-shield-check',
    title: '关注 IP 质量',
    description: '重视 IP 使用环境与连接质量，减少共享出口带来的不确定因素。'
  },
  {
    icon: 'i-lucide-users-round',
    title: '控制共享规模',
    description: '5–10 人小规模共享，团队成员清晰，日常协作和资源管理更有边界。'
  },
  {
    icon: 'i-lucide-lock-keyhole',
    title: '独享 IP 方案',
    description: '为需要明确出口归属和更高隔离度的业务，提供独享 IP 选择。'
  }
]

const plans = [
  {
    name: '小车共享',
    subtitle: '适合个人日常使用',
    description: '面向 5–10 人规模，在合理范围内共享线路资源。',
    features: [
      '单节点 5–10 人使用',
      '控制共享规模',
      '支持多设备连接',
      '基础技术支持'
    ],
    recommended: false
  },
  {
    name: '独享 IP',
    subtitle: '适合个人或企业重视出口隔离的业务',
    description: '为你分配独立网络出口，不与其他客户共用该 IP。',
    features: [
      '出口 IP 由单一客户使用',
      '减少其他客户行为带来的关联变量',
      '便于统一团队登录习惯',
      '优先技术支持'
    ],
    recommended: true
  }
]

const faqItems = [
  {
    label: '为什么专注小规模共享？',
    content: '我们更重视节点使用规模、资源分配和 IP 使用环境，而不只是追求节点数量。小规模共享更方便团队明确成员范围与日常使用方式。'
  },
  {
    label: '5–10 人小车是什么意思？',
    content: '共享小车由你和其他用户(不超过9人)共用一个节点出口，价格更优惠，适合对 IP 独占要求不高的用户。具体可用人数和资源分配以实际套餐说明为准。'
  },
  {
    label: '独享 IP 是什么意思？',
    content: '独享 IP 指网络出口地址由一个客户使用，不与其他客户共用。它有助于减少共享出口的外部变量，但不代表平台审核或账号安全的保证。'
  }
]
</script>

<template>
  <main class="min-h-screen bg-default text-default">
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-primary/10 blur-3xl" />

      <UContainer class="relative grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <UBadge color="primary" variant="subtle" class="mb-8 rounded-full px-4 py-2 text-sm">
            <span class="mr-2 inline-block size-2 rounded-full bg-primary" />
            PRIVATE NETWORK EXPERIENCE
          </UBadge>

          <h1 class="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            少一些共享，<br>
            多一份 <span class="text-primary">安心。</span>
          </h1>

          <p class="mt-8 max-w-lg text-lg leading-9 text-muted">
            专注 IP 使用环境与连接质量。<br>
            选择 5–10 人小车，或配置独享 IP。<br>
            不追求数量，只关注每一次连接体验。
          </p>

          <div class="mt-10 flex flex-wrap gap-4">
            <UButton to="#plans" color="primary" size="xl" trailing-icon="i-lucide-arrow-right" class="rounded-xl px-7 py-4 font-semibold shadow-lg shadow-primary/10">
              查看套餐
            </UButton>
            <UButton to="#features" color="neutral" variant="outline" size="xl" class="rounded-xl border-default px-7 py-4 font-semibold">
              了解我们的理念
            </UButton>
          </div>

          <div class="mt-12 flex flex-wrap gap-8 border-t border-default pt-8">
            <div>
              <div class="text-2xl font-bold">5–10 人</div>
              <div class="mt-1 text-sm text-muted">单节点规模</div>
            </div>
            <div>
              <div class="text-2xl font-bold">小规模共享</div>
              <div class="mt-1 text-sm text-muted">控制资源分配</div>
            </div>
            <div>
              <div class="text-2xl font-bold">独享可选</div>
              <div class="mt-1 text-sm text-muted">专属网络出口</div>
            </div>
          </div>
        </div>

        <!-- Network illustration -->
        <div class="relative flex min-h-[400px] items-center justify-center">
          <div class="absolute size-80 rounded-full border border-primary/20" />
          <div class="absolute size-64 rounded-full border border-primary/20" />

          <UCard class="relative z-10 rounded-3xl border-primary/20 shadow-xl shadow-primary/10" :ui="{ body: 'p-10 sm:p-10' }">
            <div class="flex flex-col items-center">
              <UIcon name="i-lucide-shield-check" class="size-32 text-primary" />
              <div class="mt-4 text-center font-bold">PRIVATE CONNECTION</div>
              <div class="mt-2 text-center text-sm text-muted">专注连接质量</div>
            </div>
          </UCard>

          <UBadge color="neutral" variant="outline" class="absolute left-0 top-12 rounded-xl bg-default px-5 py-3 shadow-sm">
            <UIcon name="i-lucide-users" class="mr-2 size-5 text-primary" />
            小规模共享
          </UBadge>

          <UBadge color="neutral" variant="outline" class="absolute bottom-12 right-0 rounded-xl bg-default px-5 py-3 shadow-sm">
            <UIcon name="i-lucide-lock-keyhole" class="mr-2 size-5 text-primary" />
            独享 IP
          </UBadge>

          <UBadge color="primary" variant="subtle" class="absolute bottom-0 left-12 rounded-full px-4 py-2 text-xs">
            Quality over Quantity
          </UBadge>
        </div>
      </UContainer>
    </section>

    <!-- Features -->
    <section id="features" class="bg-muted py-24">
      <UContainer class="max-w-7xl px-6">
        <div class="mb-14 text-center">
          <h2 class="text-3xl font-bold md:text-4xl">我们更在意连接质量，而不是节点数量</h2>
          <p class="mt-4 text-muted">从 IP 使用环境到节点资源分配，每一个细节都值得关注。</p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <UCard
            v-for="item in features"
            :key="item.title"
            class="transition hover:-translate-y-1 hover:shadow-lg"
            :ui="{ body: 'p-8 sm:p-8' }"
          >
            <UIcon :name="item.icon" class="size-8 text-primary" />
            <h3 class="mt-7 text-xl font-bold">{{ item.title }}</h3>
            <p class="mt-3 leading-7 text-muted">{{ item.description }}</p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- Plans -->
    <section id="plans" class="py-24">
      <UContainer class="max-w-7xl px-6">
        <div class="mb-14 text-center">
          <h2 class="text-3xl font-bold md:text-4xl">选择适合你的连接方式</h2>
          <p class="mt-4 text-muted">不同的使用需求，对应不同的节点使用方式。</p>
        </div>

        <div class="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <UCard
            v-for="plan in plans"
            :key="plan.name"
            class="relative overflow-visible rounded-3xl"
            :class="plan.recommended ? 'border-primary bg-primary/5 shadow-xl shadow-primary/10' : 'border-default bg-default'"
            :ui="{ body: 'p-9 sm:p-9' }"
          >
            <UBadge v-if="plan.recommended" color="primary" class="absolute right-0 -top-4 z-10 rounded-full px-5 py-2 text-sm font-semibold">
              推荐方案
            </UBadge>

            <div class="text-sm font-semibold text-primary">{{ plan.name }}</div>
            <h3 class="mt-5 text-3xl font-bold">{{ plan.subtitle }}</h3>
            <p class="mt-4 text-muted">{{ plan.description }}</p>

            <USeparator class="my-8" />

            <ul class="space-y-5">
              <li v-for="feature in plan.features" :key="feature" class="flex items-center gap-3 text-default">
                <UIcon name="i-lucide-check" class="size-5 shrink-0 text-primary" />
                {{ feature }}
              </li>
            </ul>

            <UButton
              to="/pricing"
              block
              size="xl"
              trailing-icon="i-lucide-arrow-right"
              class="mt-10 rounded-xl px-6 py-4 text-center font-semibold"
              :color="plan.recommended ? 'primary' : 'neutral'"
              :variant="plan.recommended ? 'solid' : 'outline'"
            >
              了解套餐详情
            </UButton>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- FAQ -->
    <section id="faq" class="bg-muted py-24">
      <UContainer class="max-w-3xl px-6">
        <h2 class="text-center text-3xl font-bold">常见问题</h2>
        <UAccordion :items="faqItems" type="multiple" class="mt-12" />
      </UContainer>
    </section>
  </main>
</template>
