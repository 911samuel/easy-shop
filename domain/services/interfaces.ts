// Domain Layer - Domain Service Interfaces
import type { User, Product, Order, DomainEvent } from "@/types/domain"

export interface IAuthenticationService {
  hashPassword(password: string): Promise<string>
  verifyPassword(password: string, hash: string): Promise<boolean>
  generateTokens(user: User): Promise<{ accessToken: string; refreshToken: string }>
  verifyToken(token: string): Promise<{ userId: string; email: string } | null>
  refreshTokens(refreshToken: string): Promise<{ accessToken: string; refreshToken: string } | null>
}

export interface IEmailService {
  sendWelcomeEmail(user: User): Promise<void>
  sendOrderConfirmation(user: User, order: Order): Promise<void>
  sendPasswordReset(user: User, resetToken: string): Promise<void>
}

export interface IPaymentService {
  processPayment(
    amount: number,
    paymentMethod: any,
  ): Promise<{ success: boolean; transactionId?: string; error?: string }>
  refundPayment(transactionId: string, amount: number): Promise<{ success: boolean; error?: string }>
}

export interface IInventoryService {
  checkAvailability(productId: string, quantity: number): Promise<boolean>
  reserveStock(productId: string, quantity: number): Promise<void>
  releaseStock(productId: string, quantity: number): Promise<void>
}

export interface ISearchService {
  indexProduct(product: Product): Promise<void>
  removeProduct(productId: string): Promise<void>
  search(query: string, filters?: any): Promise<Product[]>
}

export interface IEventBus {
  publish(event: DomainEvent): Promise<void>
  subscribe(eventType: string, handler: (event: DomainEvent) => Promise<void>): void
}
