// Application Layer - Use Case Interfaces and DTOs
import type { Product, Address, PaymentMethod, User } from "./models" // Assuming these types are declared in a separate file

export interface CreateProductRequest {
  name: string
  description: string
  price: number
  originalPrice?: number
  categoryId: string
  images: string[]
  stock: number
  tags: string[]
}

export interface UpdateProductRequest {
  id: string
  name?: string
  description?: string
  price?: number
  originalPrice?: number
  categoryId?: string
  images?: string[]
  stock?: number
  tags?: string[]
  isActive?: boolean
}

export interface ProductSearchRequest {
  query?: string
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  tags?: string[]
  sortBy?: "price" | "rating" | "created" | "name"
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

export interface ProductSearchResponse {
  products: Product[]
  totalCount: number
  page: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface AddToCartRequest {
  productId: string
  quantity: number
  userId?: string
  sessionId?: string
}

export interface UpdateCartItemRequest {
  productId: string
  quantity: number
  userId?: string
  sessionId?: string
}

export interface CreateOrderRequest {
  userId: string
  items: Array<{
    productId: string
    quantity: number
  }>
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: PaymentMethod
}

export interface AuthenticateUserRequest {
  email: string
  password: string
}

export interface RegisterUserRequest {
  email: string
  password: string
  name: string
}

export interface AuthenticationResult {
  user: User
  accessToken: string
  refreshToken: string
}

// Application Service Results
export interface ServiceResult<T> {
  success: boolean
  data?: T
  error?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResult<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}
