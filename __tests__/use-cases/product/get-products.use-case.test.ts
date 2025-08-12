// Testing - Use Case Tests
import { describe, it, expect, beforeEach, vi } from "vitest";
import { GetProductsUseCase } from "@/use-cases/product/get-products.use-case";
import type {
  IProductRepository,
  ICategoryRepository,
} from "@/domain/repositories/interfaces";
import type { ProductSearchRequest } from "@/types/application";

// Mock repositories
const mockProductRepository: IProductRepository = {
  findById: vi.fn(),
  findMany: vi.fn(),
  findByCategory: vi.fn(),
  findBySeller: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
  updateStock: vi.fn(),
};

const mockCategoryRepository: ICategoryRepository = {
  findAll: vi.fn(),
  findById: vi.fn(),
  findBySlug: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
};

describe("GetProductsUseCase", () => {
  let useCase: GetProductsUseCase;

  beforeEach(() => {
    useCase = new GetProductsUseCase(
      mockProductRepository,
      mockCategoryRepository
    );
    vi.clearAllMocks();
  });

  it("should return products successfully", async () => {
    // Arrange
    const request: ProductSearchRequest = {
      query: "test",
      page: 1,
      limit: 12,
    };

    const mockResult = {
      items: [
        {
          id: "1",
          name: "Test Product",
          description: "Test Description",
          price: 99.99,
          category: {
            id: "1",
            name: "Test Category",
            slug: "test",
            isActive: true,
          },
          images: ["test.jpg"],
          sellerId: "seller1",
          stock: 10,
          rating: 4.5,
          reviewCount: 100,
          tags: ["test"],
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      totalCount: 1,
      page: 1,
      pageSize: 12,
      totalPages: 1,
    };

    vi.mocked(mockProductRepository.findMany).mockResolvedValue(mockResult);

    // Act
    const result = await useCase.execute(request);

    // Assert
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data!.products).toHaveLength(1);
    expect(result.data!.products[0].name).toBe("Test Product");
    expect(mockProductRepository.findMany).toHaveBeenCalledWith({
      ...request,
      page: 1,
      limit: 12,
      sortBy: "created",
      sortOrder: "desc",
    });
  });

  it("should return error when category not found", async () => {
    // Arrange
    const request: ProductSearchRequest = {
      categoryId: "invalid-category",
      page: 1,
      limit: 12,
    };

    vi.mocked(mockCategoryRepository.findById).mockResolvedValue(null);

    // Act
    const result = await useCase.execute(request);

    // Assert
    expect(result.success).toBe(false);
    expect(result.error).toBe("Category not found");
    expect(mockCategoryRepository.findById).toHaveBeenCalledWith(
      "invalid-category"
    );
    expect(mockProductRepository.findMany).not.toHaveBeenCalled();
  });

  it("should handle repository errors gracefully", async () => {
    // Arrange
    const request: ProductSearchRequest = {
      query: "test",
      page: 1,
      limit: 12,
    };

    vi.mocked(mockProductRepository.findMany).mockRejectedValue(
      new Error("Database error")
    );

    // Act
    const result = await useCase.execute(request);

    // Assert
    expect(result.success).toBe(false);
    expect(result.error).toBe("Database error");
  });

  it("should apply default values for pagination and sorting", async () => {
    // Arrange
    const request: ProductSearchRequest = {
      query: "test",
    };

    const mockResult = {
      items: [],
      totalCount: 0,
      page: 1,
      pageSize: 12,
      totalPages: 0,
    };

    vi.mocked(mockProductRepository.findMany).mockResolvedValue(mockResult);

    // Act
    await useCase.execute(request);

    // Assert
    expect(mockProductRepository.findMany).toHaveBeenCalledWith({
      query: "test",
      page: 1,
      limit: 12,
      sortBy: "created",
      sortOrder: "desc",
    });
  });
});
