// Domain Layer - Core Business Entities
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: "customer" | "seller" | "admin"
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: Category
  images: string[]
  sellerId: string
  stock: number
  rating: number
  reviewCount: number
  tags: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string
  isActive: boolean
}

export interface CartItem {
  productId: string
  quantity: number
  price: number
  addedAt: Date
}

export interface Cart {
  id: string
  userId?: string
  sessionId?: string
  items: CartItem[]
  totalAmount: number
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: PaymentMethod
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  totalPrice: number
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface PaymentMethod {
  type: "credit_card" | "paypal" | "stripe"
  last4?: string
  brand?: string
}

export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled"

export interface Review {
  id: string
  productId: string
  userId: string
  rating: number
  comment: string
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

// Domain Events
export interface DomainEvent {
  id: string
  type: string
  aggregateId: string
  data: any
  occurredAt: Date
}

export interface ProductCreatedEvent extends DomainEvent {
  type: "product.created"
  data: {
    productId: string
    sellerId: string
    name: string
    price: number
  }
}

export interface OrderPlacedEvent extends DomainEvent {
  type: "order.placed"
  data: {
    orderId: string
    userId: string
    totalAmount: number
    items: OrderItem[]
  }
}
