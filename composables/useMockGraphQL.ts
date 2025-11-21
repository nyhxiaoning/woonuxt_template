// Simple GraphQL client for mock data
export async function useAsyncGql(queryName: string, variables?: any) {
  try {
    // Mock GraphQL responses for common queries
    const mockData = useMockData()
    
    switch (queryName) {
      case 'getProducts':
        return {
          data: {
            value: {
              products: {
                nodes: mockData.products,
                pageInfo: {
                  hasNextPage: false,
                  hasPreviousPage: false,
                  startCursor: null,
                  endCursor: null
                }
              }
            }
          }
        }
        
      case 'getProductCategories':
        return {
          data: {
            value: {
              productCategories: {
                nodes: mockData.categories
              }
            }
          }
        }
        
      case 'getProduct':
        return {
          data: {
            value: {
              product: mockData.products[0] || null
            }
          }
        }
        
      case 'getCart':
        return {
          data: {
            value: {
              cart: mockData.cart
            }
          }
        }
        
      default:
        return {
          data: {
            value: {
              [queryName.replace('get', '').toLowerCase()]: null
            }
          }
        }
    }
  } catch (error) {
    console.error(`Mock GraphQL error for ${queryName}:`, error)
    return {
      data: { value: null }
    }
  }
}