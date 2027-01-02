<script setup lang="ts">
const stages = [
  {
    number: '01',
    title: '把你带离正规渠道',
    description: '在社交平台、群聊或短视频认识“导师”“客服”“投资伙伴”，随后让你加私聊、点陌生链接，或安装来历不明的 App。',
    icon: 'i-lucide-message-circle-warning'
  },
  {
    number: '02',
    title: '用小额提现建立信任',
    description: '先让你转几百元，页面显示盈利，甚至安排一次小额到账。余额和收益可能只是后台数字，这次到账也可能是诱你加码的成本。',
    icon: 'i-lucide-wallet'
  },
  {
    number: '03',
    title: '诱导大额充值或代转',
    description: '催你借钱、贷款、凑钱“抓住机会”，要求向陌生个人账户转账，或购买虚拟币、交现金给所谓承兑员。',
    icon: 'i-lucide-arrow-up-right'
  },
  {
    number: '04',
    title: '提现时不断追加费用',
    description: '用“风控冻结、账号异常、税费、保证金、解冻费、流水不足”等借口拦住提现；付完一笔还有下一笔，最后失联。',
    icon: 'i-lucide-lock-keyhole'
  }
]

const warningSigns = [
  '让你离开平台官方 App / 官网，去陌生网站或私聊“专属客服”充值',
  '承诺稳赚、高收益、内幕消息、跟单带单或“平台漏洞”',
  '要求向与平台订单信息不一致的个人账户付款，或拆分多笔转账',
  '提现要先交税、保证金、解冻费，或要求继续充值才能取回本金',
  '让你共享屏幕、开远程控制、提供验证码、密码、助记词或私钥',
  '要求线下交现金、黄金，或买币转到指定钱包地址'
]

const responseSteps = [
  { title: '立刻停止付款', text: '不再转账、不再充值、不按对方指示操作；不要为了“验证”继续试一笔。' },
  { title: '马上联系银行和支付平台', text: '拨打银行官方客服电话，说明疑似诈骗并请求紧急止付、挂失或保护账户；越快越好。' },

  { title: '保存证据并保护设备', text: '保留聊天、网址、App 名称、订单、收款账户、转账凭证、电话和钱包地址；不要删记录。若装过远控软件，断网并用可信设备联系银行、警方，按指导处理。' }
]

useSeoMeta({
  title: '防诈骗提醒：识破虚假投资与私域充值骗局',
  description: '识别小额返现诱导大额充值、提现收费、线下交现金等骗局，了解被骗后的止损和报警步骤。'
})
</script>

<template>
  <main class="overflow-hidden bg-default text-default">
    <section class="relative border-b border-default">
      <div class="pointer-events-none absolute -right-32 -top-24 size-[32rem] rounded-full bg-amber-400/10 blur-3xl" />
      <UContainer class="relative max-w-6xl px-6 pb-20 pt-16 sm:pb-24 sm:pt-24">
        <UBadge color="warning" variant="subtle" class="rounded-full px-3 py-1.5">
          <UIcon name="i-lucide-shield-alert" class="mr-1.5 size-4" />反诈提醒
        </UBadge>
        <div class="mt-7 grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h1 class="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              提现前先交钱？<br>
              <span class="text-warning">先停下来。</span>
            </h1>
            <p class="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              小额到账不等于平台可信。骗子常先让你尝到“收益”，再诱导大额充值，等你提现时不断加收费用。记住：不要为取回账户里的钱继续转钱。
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <UButton to="#how-it-works" size="lg" color="warning" trailing-icon="i-lucide-arrow-down" class="rounded-xl">
                看懂骗局套路
              </UButton>

            </div>
          </div>
          <UCard class="rounded-3xl border-warning/20 bg-warning/5" :ui="{ body: 'p-7 sm:p-8' }">
            <div class="flex size-12 items-center justify-center rounded-2xl bg-warning/10 text-warning">
              <UIcon name="i-lucide-octagon-alert" class="size-7" />
            </div>
            <p class="mt-5 text-sm font-semibold uppercase tracking-widest text-warning">记住这一句</p>
            <p class="mt-3 text-2xl font-bold leading-snug">“账户被冻结，先充值才能提现”——高度危险，立即停止转账。</p>
            <p class="mt-4 leading-7 text-muted">真正的到账记录以银行或支付账户实际入账为准。陌生平台里的余额、收益截图和“客服承诺”都不能证明资金安全。</p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <section id="how-it-works" class="py-20 sm:py-24">
      <UContainer class="max-w-6xl px-6">
        <div class="max-w-2xl">
          <p class="text-sm font-semibold tracking-widest text-primary">常见剧本</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">从“试试看”到取不出钱</h2>
          <p class="mt-4 leading-7 text-muted">这是虚假投资平台常见的推进方式。每一步都在制造信任或催促你继续投入。</p>
        </div>
        <div class="mt-10 grid gap-4 sm:grid-cols-2">
          <UCard v-for="stage in stages" :key="stage.number" class="rounded-2xl" :ui="{ body: 'p-6 sm:p-7' }">
            <div class="flex items-start gap-4">
              <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UIcon :name="stage.icon" class="size-5" />
              </div>
              <div>
                <div class="text-xs font-bold tracking-widest text-muted">{{ stage.number }}</div>
                <h3 class="mt-1 text-lg font-bold">{{ stage.title }}</h3>
                <p class="mt-2 leading-7 text-muted">{{ stage.description }}</p>
              </div>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>

    <section class="bg-muted py-20 sm:py-24">
      <UContainer class="max-w-6xl px-6">
        <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p class="text-sm font-semibold tracking-widest text-warning">转账前核对</p>
            <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">出现一条，就暂停。</h2>
            <p class="mt-4 leading-7 text-muted">别被“大家都在赚”“马上错过机会”催着做决定。先挂断或退出私聊，再通过自己找到的官方渠道核实。</p>
          </div>
          <UCard class="rounded-2xl" :ui="{ body: 'p-6 sm:p-8' }">
            <ul class="space-y-5">
              <li v-for="warning in warningSigns" :key="warning" class="flex gap-3 leading-7">
                <UIcon name="i-lucide-circle-alert" class="mt-1 size-5 shrink-0 text-warning" />
                <span>{{ warning }}</span>
              </li>
            </ul>
          </UCard>
        </div>
        <UAlert
          icon="i-lucide-info"
          color="primary"
          variant="subtle"
          class="mt-8 rounded-2xl"
          title="关于 C2C 的重要区分"
          description="C2C 是用户之间进行交易的一种方式；本页提醒的是交易之外的私域诱导和资金风险：脱离官方流程、向不相符的账户付款、按陌生人指示转账或购买虚拟币。不要把平台页面显示的订单与对方私聊指令混为一谈；如交易涉及虚拟货币，请先了解并遵守所在地法律法规及平台规则。"
        />
      </UContainer>
    </section>
<!-- 
    <section id="if-scammed" class="py-20 sm:py-24">
      <UContainer class="max-w-6xl px-6">
        <div class="rounded-3xl bg-neutral-950 p-7 text-white sm:p-12">
          <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <UBadge color="error" variant="subtle" class="rounded-full">已经转账怎么办</UBadge>
              <h2 class="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">现在行动，争取止损。</h2>
              <p class="mt-4 leading-7 text-neutral-300">不要因为觉得丢脸而拖延，也不要相信能“内部追回”的陌生人。越早联系银行和警方，越有机会及时处置。</p>
              <div class="mt-7 flex flex-wrap gap-3">
                <UButton to="tel:110" size="lg" color="error" icon="i-lucide-phone" class="rounded-xl">紧急报警：110</UButton>
                <UButton to="tel:96110" size="lg" color="neutral" variant="outline" icon="i-lucide-phone-call" class="rounded-xl">反诈咨询：96110</UButton>
              </div>
              <p class="mt-3 text-xs leading-5 text-neutral-400">如电话链接在你的设备上不可用，请直接拨号。96110 是预警劝阻、咨询专线；正在被骗或需要报警，请拨打 110。</p>
            </div>
            <ol class="space-y-5">
              <li v-for="(step, index) in responseSteps" :key="step.title" class="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
                <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold">{{ index + 1 }}</span>
                <div>
                  <h3 class="font-bold">{{ step.title }}</h3>
                  <p class="mt-1 text-sm leading-6 text-neutral-300">{{ step.text }}</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </UContainer>
    </section> -->

  </main>
</template>
