// Mock data for development when WordPress backend is not available
export const mockProducts = [
  {
    id: '1',
    databaseId: 1,
    name: 'Sample Product 1',
    slug: 'sample-product-1',
    price: '29.99',
    regularPrice: '39.99',
    salePrice: '29.99',
    rawRegularPrice: '39.99',
    rawSalePrice: '29.99',
    onSale: true,
    description: 'This is a sample product for development.',
    shortDescription: 'Sample product description.',
    image: {
      sourceUrl: '/images/placeholder.jpg',
      altText: 'Sample Product 1'
    },
    galleryImages: [],
    categories: [
      {
        id: '1',
        name: 'Sample Category',
        slug: 'sample-category'
      }
    ],
    attributes: [],
    stockStatus: 'IN_STOCK',
    stockQuantity: 10,
    type: 'SIMPLE',
    sku: 'SAMPLE-001'
  },
  {
    id: '2',
    databaseId: 2,
    name: 'Sample Product 2',
    slug: 'sample-product-2',
    price: '49.99',
    regularPrice: '49.99',
    salePrice: null,
    rawRegularPrice: '49.99',
    rawSalePrice: null,
    onSale: false,
    description: 'Another sample product for development.',
    shortDescription: 'Another sample product.',
    image: {
      sourceUrl: '/images/placeholder.jpg',
      altText: 'Sample Product 2'
    },
    galleryImages: [],
    categories: [
      {
        id: '1',
        name: 'Sample Category',
        slug: 'sample-category'
      }
    ],
    attributes: [],
    stockStatus: 'IN_STOCK',
    stockQuantity: 5,
    type: 'SIMPLE',
    sku: 'SAMPLE-002'
  }
]

export const mockCategories = [
  {
    id: '1',
    name: 'Sample Category',
    slug: 'sample-category',
    count: 2,
    image: null,
    parent: null
  },
  {
    id: '2',
    name: 'Another Category',
    slug: 'another-category',
    count: 1,
    image: null,
    parent: null
  }
]

export const mockCart = {
  contents: {
    nodes: []
  },
  total: '0.00',
  subtotal: '0.00',
  shippingTotal: '0.00',
  contentsTotal: '0.00'
}

export function useMockData() {
  return {
    products: mockProducts,
    categories: mockCategories,
    cart: mockCart
  }
}
