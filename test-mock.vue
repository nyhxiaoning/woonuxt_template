<template>
  <div class="p-8">
    <h1 class="text-2xl font-bold mb-4">Mock Data Test</h1>
    <div class="space-y-4">
      <div>
        <h2 class="text-lg font-semibold">Products:</h2>
        <pre class="bg-gray-100 p-4 rounded">{{ JSON.stringify(products, null, 2) }}</pre>
      </div>
      <div>
        <h2 class="text-lg font-semibold">Categories:</h2>
        <pre class="bg-gray-100 p-4 rounded">{{ JSON.stringify(categories, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data } = await useSafeAsyncGql('getProductCategories', { first: 6 })
const categories = data.value?.productCategories?.nodes || []

const { data: productData } = await useSafeAsyncGql('getProducts', { first: 5 })
const products = productData.value.products?.nodes || []

console.log('Mock data test - Categories:', categories)
console.log('Mock data test - Products:', products)
</script>