export default defineNuxtConfig({

  // Get all the pages, components, composables and plugins from the parent theme
  extends: ['./woonuxt_base'],

  components: [{ path: './components', pathPrefix: false }],

  /**
   * Depending on your servers capabilities, you may need to adjust the following settings.
   * It will affect the build time but also increase the reliability of the build process.
   * If you have a server with a lot of memory and CPU, you can remove the following settings.
   * @property {number} concurrency - How many pages to prerender at once
   * @property {number} interval - How long to wait between prerendering pages
   * @property {boolean} failOnError - This stops the build from failing but the page will not be statically generated
   */
  nitro: {
    prerender: {
      concurrency: 10,
      interval: 1000,
      failOnError: false,
    },
    minify: true
  },

  // Runtime config for development
  runtimeConfig: {
    public: {
      // These will be overridden by the woonuxt-bridge module if WordPress is available
      LOGO: null,
      PRODUCTS_PER_PAGE: 24,
      GLOBAL_PRODUCT_ATTRIBUTES: [],
      MAX_PRICE: 1000,
      FRONT_END_URL: 'http://localhost:3000',
      BACKEND_URL: null,
      CURRENCY_CODE: 'USD',
      CURRENCY_SYMBOL: '$',
      WOO_NUXT_SEO: null,
      STRIPE_PUBLISHABLE_KEY: null,
    }
  },

  // Development-specific configuration
  devtools: { enabled: true },
  
  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxt/icon',
    '@nuxt/image',
    // Only include GraphQL client if not using mock endpoint
    ...(process.env.GQL_HOST && !process.env.GQL_HOST.includes('mock-graphql') ? ['nuxt-graphql-client'] : [])
  ],

  // GraphQL client configuration (only if GQL_HOST is not the mock endpoint)
  ...(process.env.GQL_HOST && !process.env.GQL_HOST.includes('mock-graphql') ? {
    graphqlClient: {
      clients: {
        default: {
          host: process.env.GQL_HOST,
          cors: true,
          retries: 1,
        }
      }
    }
  } : {}),
});
