// Application Layer - Use Cases
import type { IProductRepository, ICategoryRepository } from "@/domain/repositories/interfaces"
import type { ProductSearchRequest, ProductSearchResponse, ServiceResult } from "@/types/application"

export class GetProductsUseCase {
  constructor(
    private productRepository: IProductRepository,
    private categoryRepository: ICategoryRepository,
  ) {}

  async execute(request: ProductSearchRequest): Promise<ServiceResult<ProductSearchResponse>> {
    try {
      // Validate category if provided
      if (request.categoryId) {
        const category = await this.categoryRepository.findById(request.categoryId)
        if (!category) {
          return {
            success: false,
            error: "Category not found",
          }
        }
      }

      // Set defaults
      const searchRequest = {
        ...request,
        page: request.page || 1,
        limit: request.limit || 12,
        sortBy: request.sortBy || "created",
        sortOrder: request.sortOrder || "desc",
      }

      const result = await this.productRepository.findMany(searchRequest)

      const response: ProductSearchResponse = {
        products: result.items,
        totalCount: result.totalCount,
        page: result.page,
        totalPages: result.totalPages,
        hasNextPage: result.page < result.totalPages,
        hasPreviousPage: result.page > 1,
      }

      return {
        success: true,
        data: response,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch products",
      }
    }
  }
}
