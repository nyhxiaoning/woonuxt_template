<template>
  <div class="p-8">
    <h1 class="text-2xl font-bold mb-4">Mock Data Test</h1>
    <div class="space-y-4">
      <div>
        <h2 class="text-lg font-semibold">Products ({{ products.length }}):</h2>
        <pre class="bg-gray-100 p-4 rounded text-xs">{{ JSON.stringify(products, null, 2) }}</pre>
      </div>
      <div>
        <h2 class="text-lg font-semibold">Categories ({{ categories.length }}):</h2>
        <pre class="bg-gray-100 p-4 rounded text-xs">{{ JSON.stringify(categories, null, 2) }}</pre>
      </div>
      <div>
        <h2 class="text-lg font-semibold">Cart:</h2>
        <pre class="bg-gray-100 p-4 rounded text-xs">{{ JSON.stringify(cart, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
console.log('Testing mock data system...')

const { data: categoryData } = await useSafeAsyncGql('getProductCategories', { first: 6 })
const categories = computed(() => categoryData.value?.productCategories?.nodes || [])

const { data: productData } = await useSafeAsyncGql('getProducts', { first: 5 })
const products = computed(() => productData.value.products?.nodes || [])

const { data: cartData } = await useSafeAsyncGql('getCart')
const cart = computed(() => cartData.value?.cart || {})

console.log('Mock data loaded - Categories:', categories.value.length)
console.log('Mock data loaded - Products:', products.value.length)
console.log('Mock data loaded - Cart:', cart.value)
</script>