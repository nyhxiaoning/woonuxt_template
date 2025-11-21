import { defineNuxtModule, useLogger } from '@nuxt/kit';

import { $fetch } from 'ofetch';

type EnvSpec = {
  key: string;
  validate?: (v: string) => boolean;
  hint?: string;
};

const REQUIRED_ENV: EnvSpec[] = [
  {
    key: 'GQL_HOST',
    hint: 'Format: https://your-site.com/graphql',
  },
  {
    key: 'NUXT_IMAGE_DOMAINS',
    hint: 'Format: domain.com (single domain, comma separated if multiple)',
  },
];

function validateEnvironment() {
  const errs: string[] = [];
  for (const { key, validate, hint } of REQUIRED_ENV) {
    const val = process.env[key]?.trim();
    if (!val) {
      errs.push(`Missing env: ${key}${hint ? ` (${hint})` : ''}`);
      continue;
    }
    if (validate && !validate(val)) {
      errs.push(`Invalid env: ${key}${hint ? ` (${hint})` : ''}`);
    }
  }
  if (errs.length) {
    const logger = useLogger('woonuxt-bridge');
    logger.error('\nEnvironment validation failed:\n- ' + errs.join('\n- '));
    logger.error('\nFix your .env (see .env.example) and rerun.\n');
    process.exit(1);
  }
}

const getVersionQuery = `query getVersion {
  woonuxtSettings {
    wooCommerceSettingsVersion
  }
}`;

// Validate environment variables before module setup
validateEnvironment();

export default defineNuxtModule({
  meta: {
    name: 'woonuxt-bridge',
    configKey: 'woonuxtBridge',
  },
  async setup(_, nuxt) {
    const logger = useLogger('woonuxt-bridge');
    
    // Check if we're using mock GraphQL endpoint
    const isMockEndpoint = process.env.GQL_HOST?.includes('mock-graphql')
    
    // If using mock endpoint, disable GraphQL client to prevent errors
    if (isMockEndpoint) {
      logger.info('Development mode detected - using mock GraphQL endpoint')
      // Remove GraphQL client from modules if it exists
      const gqlIndex = nuxt.options.modules.findIndex((module: any) => 
        module === 'nuxt-graphql-client' || 
        (Array.isArray(module) && module[0] === 'nuxt-graphql-client')
      )
      if (gqlIndex !== -1) {
        nuxt.options.modules.splice(gqlIndex, 1)
        logger.info('Disabled nuxt-graphql-client for development mode')
      }
      return // Skip the rest of the setup for development mode
    }

    // Environment variables are guaranteed to be valid at this point
    const GQL_HOST = process.env.GQL_HOST!;
    let WOONUXT_SETTINGS_PLUGIN_VERSION = 0;

    // Get the version of the woonuxt-settings plugin
    try {
      const { data } = await $fetch(GQL_HOST, {
        method: 'POST',
        body: JSON.stringify({ query: getVersionQuery }),
        headers: { Origin: process.env.APP_HOST || 'http://localhost:3000' },
        timeout: 5000, // Add timeout to prevent hanging
        retry: 1, // Add retry logic
      });

      const versionString = data.woonuxtSettings?.wooCommerceSettingsVersion || '0.0.0';
      logger.success(`WooNuxt Settings Plugin: v${versionString}`);

      // Convert semantic version to comparable number (e.g., "2.2.1" -> 20201, "1.0.55" -> 10055)
      const versionParts = versionString.split('.').map((part: string) => parseInt(part.replace(/\D/g, ''), 10) || 0);
      WOONUXT_SETTINGS_PLUGIN_VERSION = versionParts[0] * 10000 + versionParts[1] * 100 + versionParts[2];
    } catch (error) {
      logger.warn(`Failed to connect to WordPress GraphQL endpoint: ${GQL_HOST}`);
      logger.warn('This is expected if you haven\'t set up WordPress yet. Using fallback configuration.');
      logger.debug('Connection error details:', error);
      // Set fallback version to 0.0.0 to use basic features
      WOONUXT_SETTINGS_PLUGIN_VERSION = 0;
    }

    const wooNuxtSEO = WOONUXT_SETTINGS_PLUGIN_VERSION > 10043 ? 'wooNuxtSEO { provider url handle }' : '';
    const currencyCode = WOONUXT_SETTINGS_PLUGIN_VERSION > 10055 ? 'currencyCode' : '';
    const currencySymbol = WOONUXT_SETTINGS_PLUGIN_VERSION > 10055 ? 'currencySymbol' : '';

    const woonuxtSettings = `{
        primary_color
        logo
        publicIntrospectionEnabled
        frontEndUrl
        productsPerPage
        maxPrice
        global_attributes {
          slug
          showCount
          openByDefault
          label
          hideEmpty
        }
        stripeSettings {
          enabled
          testmode
          test_publishable_key
          publishable_key
        }
        ${wooNuxtSEO}
        ${currencyCode}
        ${currencySymbol}
    }`;

    const query = `
    query getWooNuxtSettings {
      woonuxtSettings ${woonuxtSettings}
      generalSettings { title }
      allSettings { generalSettingsUrl }
    }`;

    try {
      const { data } = await $fetch(GQL_HOST, {
        method: 'POST',
        body: JSON.stringify({ query }),
        headers: { Origin: process.env.APP_HOST || 'http://localhost:3000' },
        timeout: 5000, // Add timeout to prevent hanging
        retry: 1, // Add retry logic
      });

      // Default env variables
      process.env.PRIMARY_COLOR = data.woonuxtSettings?.primary_color || '#7F54B2';

      // Default runtimeConfig
      nuxt.options.runtimeConfig.public.LOGO = data.woonuxtSettings?.logo || null;
      nuxt.options.runtimeConfig.public.PRODUCTS_PER_PAGE = data.woonuxtSettings?.productsPerPage || process.env.PRODUCTS_PER_PAGE || 24;
      nuxt.options.runtimeConfig.public.GLOBAL_PRODUCT_ATTRIBUTES = data.woonuxtSettings?.global_attributes || [];
      nuxt.options.runtimeConfig.public.MAX_PRICE = data.woonuxtSettings?.maxPrice || 1000;
      nuxt.options.runtimeConfig.public.FRONT_END_URL = data.woonuxtSettings?.frontEndUrl || null;
      nuxt.options.runtimeConfig.public.BACKEND_URL = data.allSettings?.generalSettingsUrl || null;
      nuxt.options.runtimeConfig.public.CURRENCY_CODE = data.woonuxtSettings?.currencyCode || null;
      nuxt.options.runtimeConfig.public.CURRENCY_SYMBOL = data.woonuxtSettings?.currencySymbol || null;
      nuxt.options.runtimeConfig.public.WOO_NUXT_SEO = data.woonuxtSettings?.wooNuxtSEO || null;
      // Site title
      process.env.SITE_TITLE = data.generalSettings?.title || 'WooNuxt';

      // Stripe
      if (data.woonuxtSettings?.stripeSettings?.enabled) {
        nuxt.options.runtimeConfig.public.STRIPE_PUBLISHABLE_KEY =
          data.woonuxtSettings?.stripeSettings?.testmode === 'yes'
            ? data.woonuxtSettings?.stripeSettings?.test_publishable_key
            : data.woonuxtSettings?.stripeSettings?.publishable_key;
      }
    } catch (error) {
      logger.warn('Failed to fetch WooNuxt settings from WordPress. Using fallback configuration.');
      logger.debug('Settings fetch error details:', error);
      
      // Set fallback configuration when WordPress is not available
      process.env.PRIMARY_COLOR = process.env.PRIMARY_COLOR || '#7F54B2';
      process.env.SITE_TITLE = process.env.SITE_TITLE || 'WooNuxt';
      
      nuxt.options.runtimeConfig.public.LOGO = process.env.NUXT_PUBLIC_LOGO || null;
      nuxt.options.runtimeConfig.public.PRODUCTS_PER_PAGE = process.env.NUXT_PUBLIC_PRODUCTS_PER_PAGE || 24;
      nuxt.options.runtimeConfig.public.GLOBAL_PRODUCT_ATTRIBUTES = [];
      nuxt.options.runtimeConfig.public.MAX_PRICE = 1000;
      nuxt.options.runtimeConfig.public.FRONT_END_URL = process.env.APP_HOST || 'http://localhost:3000';
      nuxt.options.runtimeConfig.public.BACKEND_URL = null;
      nuxt.options.runtimeConfig.public.CURRENCY_CODE = process.env.NUXT_PUBLIC_CURRENCY_CODE || 'USD';
      nuxt.options.runtimeConfig.public.CURRENCY_SYMBOL = process.env.NUXT_PUBLIC_CURRENCY_SYMBOL || '$';
      nuxt.options.runtimeConfig.public.WOO_NUXT_SEO = null;
      nuxt.options.runtimeConfig.public.STRIPE_PUBLISHABLE_KEY = process.env.NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || null;
    }
  },
});
