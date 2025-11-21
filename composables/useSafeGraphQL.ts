// Wrapper for GraphQL queries to handle missing WordPress backend
export async function useSafeAsyncGql(queryName: string, variables?: any) {
  try {
    // Try to use the actual GraphQL query if available
    if (typeof useAsyncGql === 'function') {
      const result = await useAsyncGql(queryName, variables)
      
      // Check if we got valid data
      if (result?.data?.value && !isEmptyResponse(result.data.value)) {
        return result
      }
    }
    
    // If no valid data or GraphQL not available, return mock data
    return { data: { value: getMockDataForQuery(queryName, variables) } }
  } catch (error) {
    console.warn(`GraphQL query failed: ${queryName}, using mock data`, error)
    return { data: { value: getMockDataForQuery(queryName, variables) } }
  }
}

function isEmptyResponse(data: any): boolean {
  if (!data) return true
  
  // Check for empty arrays or null objects
  if (Array.isArray(data)) return data.length === 0
  if (typeof data === 'object') {
    return Object.keys(data).every(key => {
      const value = data[key]
      return value === null || value === undefined || 
             (Array.isArray(value) && value.length === 0) ||
             (typeof value === 'object' && Object.keys(value).length === 0)
    })
  }
  
  return false
}

function getMockDataForQuery(queryName: string, variables?: any): any {
  const mockData = useMockData()
  
  switch (queryName) {
    case 'getProducts':
      return {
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
      
    case 'getProductCategories':
      return {
        productCategories: {
          nodes: mockData.categories
        }
      }
      
    case 'getProduct':
      return {
        product: mockData.products[0] || null
      }
      
    case 'getCart':
      return {
        cart: mockData.cart
      }
      
    case 'getProductCategories':
      return {
        productCategories: {
          nodes: mockData.categories
        }
      }
      
    default:
      return {
        [queryName.replace('get', '').toLowerCase()]: null
      }
  }
}