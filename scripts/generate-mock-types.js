#!/usr/bin/env node

// Script to generate mock GraphQL types for development mode
// This prevents the GraphQL code generator from failing

const fs = require('fs')
const path = require('path')

const mockTypes = `// Auto-generated mock GraphQL types for development mode
// This file prevents GraphQL code generation errors in development

export enum ProductsOrderByEnum {
  DATE = 'DATE',
  MODIFIED = 'MODIFIED',
  TITLE = 'TITLE',
  SLUG = 'SLUG',
  PRICE = 'PRICE',
  POPULARITY = 'POPULARITY',
  RATING = 'RATING'
}

export enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  ON_BACKORDER = 'ON_BACKORDER'
}

export enum ProductType {
  SIMPLE = 'SIMPLE',
  VARIABLE = 'VARIABLE',
  EXTERNAL = 'EXTERNAL',
  GROUPED = 'GROUPED'
}

export interface Product {
  id: string
  name: string
  slug: string
  price?: string
  regularPrice?: string
  salePrice?: string
  onSale: boolean
  description?: string
  shortDescription?: string
  image?: MediaItem
  galleryImages: MediaItem[]
  categories: ProductCategory[]
  attributes: ProductAttribute[]
  stockStatus: StockStatus
  stockQuantity?: number
  type: ProductType
  sku?: string
}

export interface ProductCategory {
  id: string
  name: string
  slug: string
  count: number
  image?: MediaItem
  parent?: ProductCategory
}

export interface MediaItem {
  sourceUrl?: string
  altText?: string
}

export interface ProductAttribute {
  id: string
  name: string
  slug: string
  options: string[]
}

export interface Cart {
  contents: CartContents
  total: string
  subtotal: string
  shippingTotal: string
  contentsTotal: string
}

export interface CartContents {
  nodes: CartItem[]
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  total: string
}
`

// Create the .nuxt directory if it doesn't exist
const nuxtDir = path.join(__dirname, '..', '.nuxt', 'gql')
if (!fs.existsSync(nuxtDir)) {
  fs.mkdirSync(nuxtDir, { recursive: true })
}

// Write the mock types file
const typesFile = path.join(nuxtDir, 'default.ts')
fs.writeFileSync(typesFile, mockTypes)

console.log('✅ Generated mock GraphQL types at:', typesFile)