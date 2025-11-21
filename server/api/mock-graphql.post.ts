// Mock GraphQL endpoint for development
// This provides basic data when WordPress backend is not available

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { query } = body

  // Mock responses for common queries
  if (query?.includes('getVersion')) {
    return {
      data: {
        woonuxtSettings: {
          wooCommerceSettingsVersion: '1.0.0'
        }
      }
    }
  }

  if (query?.includes('getWooNuxtSettings')) {
    return {
      data: {
        woonuxtSettings: {
          primary_color: '#7F54B2',
          logo: null,
          publicIntrospectionEnabled: true,
          frontEndUrl: 'http://localhost:3000',
          productsPerPage: 12,
          maxPrice: 1000,
          global_attributes: [],
          stripeSettings: {
            enabled: false,
            testmode: 'yes',
            test_publishable_key: '',
            publishable_key: ''
          },
          currencyCode: 'USD',
          currencySymbol: '$'
        },
        generalSettings: {
          title: 'WooNuxt Development Store'
        },
        allSettings: {
          generalSettingsUrl: 'http://localhost:3000'
        }
      }
    }
  }

  // Default empty response for other queries
  return {
    data: {
      products: [],
      categories: [],
      cart: null,
      customer: null
    }
  }
})