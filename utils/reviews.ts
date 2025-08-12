import type { Review } from "@/types"

// Mock reviews database
const mockReviews: Review[] = [
  {
    id: "1",
    userId: "1",
    userName: "John Doe",
    userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    productId: 1,
    rating: 5,
    comment: "Excellent running shoes! Very comfortable and great for long runs.",
    createdAt: new Date("2024-01-15"),
    helpful: 12,
  },
  {
    id: "2",
    userId: "2",
    userName: "Jane Smith",
    userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    productId: 1,
    rating: 4,
    comment: "Good quality shoes, but sizing runs a bit small. Order half a size up.",
    createdAt: new Date("2024-01-20"),
    helpful: 8,
  },
  {
    id: "3",
    userId: "1",
    userName: "John Doe",
    userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    productId: 7,
    rating: 5,
    comment: "Amazing sound quality and the noise cancellation is top-notch!",
    createdAt: new Date("2024-01-25"),
    helpful: 15,
  },
]

export const getReviewsForProduct = (productId: number): Review[] => {
  return mockReviews
    .filter((review) => review.productId === productId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export const addReview = (review: Omit<Review, "id" | "createdAt" | "helpful">): Review => {
  const newReview: Review = {
    ...review,
    id: Date.now().toString(),
    createdAt: new Date(),
    helpful: 0,
  }

  mockReviews.push(newReview)
  return newReview
}

export const getAverageRating = (productId: number): { average: number; total: number } => {
  const reviews = getReviewsForProduct(productId)
  if (reviews.length === 0) return { average: 0, total: 0 }

  const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
  return {
    average: sum / reviews.length,
    total: reviews.length,
  }
}

export const markReviewHelpful = (reviewId: string): void => {
  const review = mockReviews.find((r) => r.id === reviewId)
  if (review) {
    review.helpful += 1
  }
}
