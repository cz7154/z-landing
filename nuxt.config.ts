// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image'
  ],

  devtools: {
    enabled: true
  },
    ssr: true,

  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },

  css: ['~/assets/css/main.css'],

  vite: {
    server: {
      // Local development only. Production uses the site's Nginx reverse proxy.
      proxy: {
        '/api/backend': {
          target: process.env.NUXT_API_BASE_URL || process.env.API_BASE_URL || process.env.NUXT_PUBLIC_API_BASE_URL || 'https://admin.czvps.top',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api\/backend/, '')
        }
      }
    }
  },

  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  ui: {
    fonts: false,
    eslint: {
      ignore: ['^stars$', '^star-layer$', '^star$'],
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  routeRules: {
    '/docs': { redirect: '/docs/getting-started', prerender: false }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  ogImage: {
    zeroRuntime: true
  },

  prerender: {
    routes: [
      '/'
    ],
    crawlLinks: true
  }
})
