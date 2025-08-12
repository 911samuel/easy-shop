// Domain Layer - Repository Interfaces (Abstractions)
import type { Product, User, Cart, Order, Category, Review, CartItem, OrderStatus } from "@/types/domain"
import type { ProductSearchRequest, PaginatedResult } from "@/types/application"

export interface IUserRepository {
  findById(id: string): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
  create(user: Omit<User, "id" | "createdAt" | "updatedAt">): Promise<User>
  update(id: string, data: Partial<User>): Promise<User>
  delete(id: string): Promise<void>
}

export interface IProductRepository {
  findById(id: string): Promise<Product | null>
  findMany(request: ProductSearchRequest): Promise<PaginatedResult<Product>>
  findByCategory(categoryId: string, limit?: number): Promise<Product[]>
  findBySeller(sellerId: string): Promise<Product[]>
  create(product: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product>
  update(id: string, data: Partial<Product>): Promise<Product>
  delete(id: string): Promise<void>
  updateStock(id: string, quantity: number): Promise<void>
}

export interface ICategoryRepository {
  findAll(): Promise<Category[]>
  findById(id: string): Promise<Category | null>
  findBySlug(slug: string): Promise<Category | null>
  create(category: Omit<Category, "id">): Promise<Category>
  update(id: string, data: Partial<Category>): Promise<Category>
  delete(id: string): Promise<void>
}

export interface ICartRepository {
  findByUserId(userId: string): Promise<Cart | null>
  findBySessionId(sessionId: string): Promise<Cart | null>
  create(cart: Omit<Cart, "id" | "createdAt" | "updatedAt">): Promise<Cart>
  update(id: string, data: Partial<Cart>): Promise<Cart>
  delete(id: string): Promise<void>
  addItem(cartId: string, item: CartItem): Promise<Cart>
  updateItem(cartId: string, productId: string, quantity: number): Promise<Cart>
  removeItem(cartId: string, productId: string): Promise<Cart>
  clear(cartId: string): Promise<Cart>
}

export interface IOrderRepository {
  findById(id: string): Promise<Order | null>
  findByUserId(userId: string): Promise<Order[]>
  create(order: Omit<Order, "id" | "createdAt" | "updatedAt">): Promise<Order>
  update(id: string, data: Partial<Order>): Promise<Order>
  updateStatus(id: string, status: OrderStatus): Promise<Order>
}

export interface IReviewRepository {
  findByProductId(productId: string): Promise<Review[]>
  findByUserId(userId: string): Promise<Review[]>
  create(review: Omit<Review, "id" | "createdAt" | "updatedAt">): Promise<Review>
  update(id: string, data: Partial<Review>): Promise<Review>
  delete(id: string): Promise<void>
}
