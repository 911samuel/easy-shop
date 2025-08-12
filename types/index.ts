export type Category = "shoes" | "clothes" | "electronics" | "books" | "home" | "sports" | "beauty" | "toys"

export interface Product {
  id: number
  name: string
  category: Category
  price: number
  image: string
  description: string
  reviews?: Review[]
  averageRating?: number
  totalReviews?: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface OrderData {
  items: CartItem[]
  total: number
  orderNumber: string
  customerName: string
  customerEmail: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: Date
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  productId: number
  rating: number
  comment: string
  createdAt: Date
  helpful: number
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}
