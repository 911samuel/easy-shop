// Testing - Repository Tests
import { describe, it, expect, beforeEach, vi } from "vitest"
import { ProductRepository } from "@/infrastructure/repositories/product.repository"
import type { ProductSearchRequest } from "@/types/application"

// Mock database
const mockDb = {
  query: vi.fn(),
}

describe("ProductRepository", () => {
  let repository: ProductRepository

  beforeEach(() => {
    repository = new ProductRepository(mockDb)
    vi.clearAllMocks()
  })

  it("should find product by id", async () => {
    // Arrange
    const mockRow = {
      id: "1",
      name: "Test Product",
      description: "Test Description",
      price: "99.99",
      original_price: "119.99",
      category_id: "cat1",
      images: '["test.jpg"]',
      seller_id: "seller1",
      stock: "10",
      rating: "4.5",
      review_count: "100",
      tags: '["test"]',
      is_active: true,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
    }

    mockDb.query.mockResolvedValue({ rows: [mockRow] })

    // Act
    const result = await repository.findById("1")

    // Assert
    expect(result).toBeDefined()
    expect(result!.id).toBe("1")
    expect(result!.name).toBe("Test Product")
    expect(result!.price).toBe(99.99)
    expect(mockDb.query).toHaveBeenCalledWith("SELECT * FROM products WHERE id = $1 AND is_active = true", ["1"])
  })

  it("should return null when product not found", async () => {
    // Arrange
    mockDb.query.mockResolvedValue({ rows: [] })

    // Act
    const result = await repository.findById("nonexistent")

    // Assert
    expect(result).toBeNull()
  })

  it("should search products with filters", async () => {
    // Arrange
    const request: ProductSearchRequest = {
      query: "test",
      categoryId: "cat1",
      minPrice: 50,
      maxPrice: 200,
      page: 1,
      limit: 12,
    }

    const mockRows = [
      {
        id: "1",
        name: "Test Product",
        description: "Test Description",
        price: "99.99",
        category_id: "cat1",
        images: '["test.jpg"]',
        seller_id: "seller1",
        stock: "10",
        rating: "4.5",
        review_count: "100",
        tags: '["test"]',
        is_active: true,
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
      },
    ]

    mockDb.query
      .mockResolvedValueOnce({ rows: mockRows }) // Main query
      .mockResolvedValueOnce({ rows: [{ count: "1" }] }) // Count query

    // Act
    const result = await repository.findMany(request)

    // Assert
    expect(result.items).toHaveLength(1)
    expect(result.totalCount).toBe(1)
    expect(result.page).toBe(1)
    expect(result.totalPages).toBe(1)
  })

  it("should create product successfully", async () => {
    // Arrange
    const productData = {
      name: "New Product",
      description: "New Description",
      price: 149.99,
      originalPrice: 199.99,
      category: { id: "cat1", name: "Category", slug: "category", isActive: true },
      images: ["new.jpg"],
      sellerId: "seller1",
      stock: 20,
      rating: 0,
      reviewCount: 0,
      tags: ["new"],
      isActive: true,
    }

    const mockRow = {
      id: "2",
      name: "New Product",
      description: "New Description",
      price: "149.99",
      original_price: "199.99",
      category_id: "cat1",
      images: '["new.jpg"]',
      seller_id: "seller1",
      stock: "20",
      rating: "0",
      review_count: "0",
      tags: '["new"]',
      is_active: true,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
    }

    mockDb.query.mockResolvedValue({ rows: [mockRow] })

    // Act
    const result = await repository.create(productData)

    // Assert
    expect(result.id).toBe("2")
    expect(result.name).toBe("New Product")
    expect(result.price).toBe(149.99)
    expect(mockDb.query).toHaveBeenCalledWith(
      expect.stringContaining("INSERT INTO products"),
      expect.arrayContaining([
        "New Product",
        "New Description",
        149.99,
        199.99,
        "cat1",
        '["new.jpg"]',
        "seller1",
        20,
        0,
        0,
        '["new"]',
        true,
      ]),
    )
  })
})
