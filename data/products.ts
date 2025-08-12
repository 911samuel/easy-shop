import type { Product } from "../types"

export const mockProducts: Product[] = [
  // Shoes
  {
    id: 1,
    name: "Running Sneakers",
    category: "shoes",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop",
    description:
      "Comfortable running sneakers with excellent cushioning and breathability. Perfect for daily workouts and casual wear.",
    averageRating: 4.2,
    totalReviews: 127,
  },
  {
    id: 2,
    name: "Leather Boots",
    category: "shoes",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=300&h=300&fit=crop",
    description: "Premium leather boots with durable construction. Ideal for both casual and formal occasions.",
    averageRating: 4.5,
    totalReviews: 89,
  },
  {
    id: 3,
    name: "Canvas Sneakers",
    category: "shoes",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300&h=300&fit=crop",
    description: "Classic canvas sneakers with a timeless design. Lightweight and comfortable for everyday wear.",
    averageRating: 4.0,
    totalReviews: 203,
  },

  // Clothes
  {
    id: 4,
    name: "Cotton T-Shirt",
    category: "clothes",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
    description: "100% organic cotton t-shirt with a comfortable fit. Available in multiple colors and sizes.",
    averageRating: 4.3,
    totalReviews: 156,
  },
  {
    id: 5,
    name: "Denim Jacket",
    category: "clothes",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&h=300&fit=crop",
    description: "Classic denim jacket with a modern fit. Perfect for layering and adding style to any outfit.",
    averageRating: 4.4,
    totalReviews: 92,
  },
  {
    id: 6,
    name: "Summer Dress",
    category: "clothes",
    price: 64.99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=300&fit=crop",
    description: "Elegant summer dress made from lightweight fabric. Perfect for warm weather and special occasions.",
    averageRating: 4.6,
    totalReviews: 78,
  },

  // Electronics
  {
    id: 7,
    name: "Wireless Headphones",
    category: "electronics",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    description:
      "Premium wireless headphones with noise cancellation and superior sound quality. Long battery life included.",
    averageRating: 4.7,
    totalReviews: 234,
  },
  {
    id: 8,
    name: "Smartphone",
    category: "electronics",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop",
    description: "Latest smartphone with advanced camera features, fast processor, and all-day battery life.",
    averageRating: 4.5,
    totalReviews: 412,
  },
  {
    id: 9,
    name: "Laptop",
    category: "electronics",
    price: 999.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop",
    description:
      "High-performance laptop perfect for work and entertainment. Lightweight design with powerful specifications.",
    averageRating: 4.8,
    totalReviews: 189,
  },

  // Books
  {
    id: 10,
    name: "JavaScript: The Good Parts",
    category: "books",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop",
    description: "Essential guide to JavaScript programming. Learn the best practices and avoid common pitfalls.",
    averageRating: 4.4,
    totalReviews: 167,
  },
  {
    id: 11,
    name: "Design Patterns",
    category: "books",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop",
    description: "Classic book on software design patterns. A must-read for any serious programmer.",
    averageRating: 4.6,
    totalReviews: 143,
  },

  // Home
  {
    id: 12,
    name: "Coffee Maker",
    category: "home",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
    description: "Premium coffee maker with programmable settings. Brew the perfect cup every time.",
    averageRating: 4.3,
    totalReviews: 98,
  },
  {
    id: 13,
    name: "Table Lamp",
    category: "home",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    description: "Modern table lamp with adjustable brightness. Perfect for reading and ambient lighting.",
    averageRating: 4.1,
    totalReviews: 76,
  },

  // Sports
  {
    id: 14,
    name: "Yoga Mat",
    category: "sports",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop",
    description: "Non-slip yoga mat with excellent cushioning. Perfect for yoga, pilates, and stretching exercises.",
    averageRating: 4.5,
    totalReviews: 134,
  },
  {
    id: 15,
    name: "Dumbbells Set",
    category: "sports",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
    description: "Adjustable dumbbells set for home workouts. Build strength and muscle with versatile exercises.",
    averageRating: 4.4,
    totalReviews: 87,
  },

  // Beauty
  {
    id: 16,
    name: "Skincare Set",
    category: "beauty",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&h=300&fit=crop",
    description: "Complete skincare routine with cleanser, toner, and moisturizer. Suitable for all skin types.",
    averageRating: 4.6,
    totalReviews: 112,
  },
  {
    id: 17,
    name: "Hair Dryer",
    category: "beauty",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=300&h=300&fit=crop",
    description: "Professional hair dryer with multiple heat settings. Achieve salon-quality results at home.",
    averageRating: 4.2,
    totalReviews: 94,
  },

  // Toys
  {
    id: 18,
    name: "Building Blocks Set",
    category: "toys",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=300&h=300&fit=crop",
    description: "Creative building blocks set for kids. Encourages imagination and problem-solving skills.",
    averageRating: 4.7,
    totalReviews: 156,
  },
  {
    id: 19,
    name: "Remote Control Car",
    category: "toys",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop",
    description: "High-speed remote control car with rechargeable battery. Hours of fun for kids and adults.",
    averageRating: 4.3,
    totalReviews: 89,
  },
]

// In-memory store for new products added by sellers
export const dynamicProducts: Product[] = []
