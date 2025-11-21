export enum ProductsOrderByEnum {
  DATE = 'DATE',
  MODIFIED = 'MODIFIED',
  TITLE = 'TITLE',
  SLUG = 'SLUG',
  PRICE = 'PRICE',
  POPULARITY = 'POPULARITY',
  RATING = 'RATING'
}

export enum StockStatusEnum {
  IN_STOCK = 'IN_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  ON_BACKORDER = 'ON_BACKORDER'
}

export enum ProductTypesEnum {
  SIMPLE = 'SIMPLE',
  VARIABLE = 'VARIABLE',
  EXTERNAL = 'EXTERNAL',
  GROUPED = 'GROUPED'
}

export enum OrderStatusEnum {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}

export enum LoginProviderEnum {
  PASSWORD = 'PASSWORD',
  GOOGLE = 'GOOGLE',
  GITHUB = 'GITHUB',
  FACEBOOK = 'FACEBOOK',
  APPLE = 'APPLE'
}

export enum TaxonomyEnum {
  PRODUCTCATEGORY = 'PRODUCTCATEGORY'
}
