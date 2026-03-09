// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module'],
  
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&display=swap'
        }
      ]
    }
  },

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'brutal',
        themes: {
          brutal: {
            dark: false,
            colors: {
              background: '#FFFDF7',
              surface: '#FFFFFF',
              primary: '#000000',
              secondary: '#FF6B9D',
              accent: '#FFE500',
              error: '#FF5252',
              info: '#00D4FF',
              success: '#ADFF2F',
              warning: '#FF9500',
              'on-background': '#000000',
              'on-surface': '#000000',
              'on-primary': '#FFFFFF',
              'on-secondary': '#000000',
              'on-accent': '#000000',
            }
          }
        }
      },
      defaults: {
        VCard: {
          rounded: 'lg',
          elevation: 0,
        },
        VBtn: {
          rounded: 'lg',
          elevation: 0,
        },
        VChip: {
          rounded: 'lg',
        }
      }
    },
  },

  css: ['~/assets/styles/brutal.css'],
})
