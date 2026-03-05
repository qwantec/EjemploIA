// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'warmPlayful',
        themes: {
          warmPlayful: {
            dark: false,
            colors: {
              background: '#FFF9F0',
              surface: '#FFFFFF',
              primary: '#FF6B6B',
              secondary: '#4ECDC4',
              accent: '#9B8ACA',
              error: '#FF6B6B',
              warning: '#F4A261',
              success: '#95D5B2',
              info: '#4ECDC4',
              purple: '#9B8ACA',
              teal: '#4ECDC4',
              orange: '#F4A261',
              blue: '#5B9BD5',
              green: '#95D5B2',
            },
          },
        },
      },
    },
  },
})
