# WooNuxt - Optimized for Development

A modern, fast, and SEO-optimized e-commerce storefront for WooCommerce built with Nuxt.js. This version has been enhanced to work without requiring an immediate WordPress backend connection.

## 🚀 Quick Start (Development Mode)

The project now supports **development mode** that allows you to run and test the frontend without a WordPress backend:

```bash
# Run the setup script
./setup-dev.sh

# Or manually:
cp .env.development .env
pnpm install
pnpm dev
```

Visit `http://localhost:3000` to see your store with mock data.

## 🛠️ Problem Solved

**Original Issue**: The project would fail to start with this error:
```
ERROR [POST] "https://wp.example.com/graphql": <no response> fetch failed
```

**Solution**: Enhanced the project with:
- ✅ Graceful error handling for missing WordPress backend
- ✅ Mock data system for development
- ✅ Safe GraphQL wrapper that falls back to mock data
- ✅ Development-friendly configuration
- ✅ Timeout and retry logic for network requests

## 📋 Environment Configuration

### Development Mode (No WordPress Required)
```bash
# Copy development environment
cp .env.development .env

# Start development server
pnpm dev
```

### Production Mode (With WordPress)
```bash
# Set up your WordPress backend
GQL_HOST="https://your-wordpress-site.com/graphql"
NUXT_IMAGE_DOMAINS="your-wordpress-site.com"

# Start production build
pnpm build
pnpm preview
```

## 🏗️ Architecture Improvements

### 1. Enhanced Error Handling
- **Module**: `woonuxt_base/modules/woonuxt-bridge.ts`
- **Features**:
  - Timeout protection (5s) to prevent hanging
  - Retry logic for failed requests
  - Graceful fallback to default configuration
  - Informative warning messages instead of crashes

### 2. Safe GraphQL Wrapper
- **Module**: `composables/useSafeGraphQL.ts`
- **Features**:
  - Automatic fallback to mock data
  - Empty response detection
  - Type-safe mock data generation

### 3. Mock Data System
- **Module**: `composables/useMockData.ts`
- **Features**:
  - Sample products and categories
  - Realistic data structure
  - Easy to extend with more mock data

### 4. Development API Endpoint
- **Module**: `server/api/mock-graphql.post.ts`
- **Features**:
  - Mock GraphQL responses
  - Handles common queries
  - Extensible for additional mock data

## 🔧 Configuration Options

### Required Environment Variables
```bash
GQL_HOST="http://localhost:3000/api/mock-graphql"  # For development
NUXT_IMAGE_DOMAINS="localhost"                     # For development
```

### Optional Configuration
```bash
# Development settings
NUXT_PUBLIC_PRODUCTS_PER_PAGE="12"
NUXT_PUBLIC_CURRENCY_CODE="USD"
NUXT_PUBLIC_CURRENCY_SYMBOL="$"
PRIMARY_COLOR="#7F54B2"
SITE_TITLE="Your Store Name"
```

## 📦 WordPress Backend Setup (Optional)

When you're ready to connect to a real WordPress backend:

1. **Install WordPress** with WooCommerce
2. **Install Required Plugins**:
   - WP GraphQL
   - WooNuxt Settings (from GitHub)
   - WooGraphQL (for WooCommerce GraphQL support)

3. **Update Environment Variables**:
   ```bash
   GQL_HOST="https://your-domain.com/graphql"
   NUXT_IMAGE_DOMAINS="your-domain.com"
   ```

4. **Restart the application**

## 🧪 Testing

### Development Mode
```bash
# Test with mock data
pnpm dev

# Check if the application loads without errors
# Visit http://localhost:3000
```

### Production Mode
```bash
# Test with WordPress backend
pnpm build
pnpm preview
```

## 🎯 Key Benefits

1. **Faster Development**: No need to set up WordPress for frontend development
2. **Better Error Handling**: Graceful degradation instead of crashes
3. **Improved Reliability**: Timeout and retry logic prevents hanging
4. **Easy Testing**: Mock data allows for consistent testing scenarios
5. **Smooth Transition**: Easy switch from development to production mode

## 🔍 Troubleshooting

### Still Getting Errors?

1. **Check Environment Variables**:
   ```bash
   # Verify your .env file exists and has correct values
   cat .env
   ```

2. **Clear Cache**:
   ```bash
   rm -rf node_modules/.cache
   rm -rf .nuxt
   pnpm dev
   ```

3. **Check Network Issues**:
   - Ensure no firewall blocking localhost:3000
   - Check if port 3000 is available

4. **Debug Mode**:
   ```bash
   # Enable debug logging
   DEBUG=nuxt:* pnpm dev
   ```

## 📚 Additional Resources

- [WooNuxt Documentation](https://woonuxt.com)
- [Nuxt.js Documentation](https://nuxt.com)
- [WooCommerce GraphQL Documentation](https://woocommerce.github.io/woocommerce/graphql/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test both development and production modes
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.