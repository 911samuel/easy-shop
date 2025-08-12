import type { IProductRepository, ICategoryRepository } from "@/domain/repositories/interfaces"
import type { IEventBus } from "@/domain/services/interfaces"
import type { CreateProductRequest, ServiceResult } from "@/types/application"
import type { Product, ProductCreatedEvent } from "@/types/domain"

export class CreateProductUseCase {
  constructor(
    private productRepository: IProductRepository,
    private categoryRepository: ICategoryRepository,
    private eventBus: IEventBus,
  ) {}

  async execute(request: CreateProductRequest, sellerId: string): Promise<ServiceResult<Product>> {
    try {
      // Validate category exists
      const category = await this.categoryRepository.findById(request.categoryId)
      if (!category) {
        return {
          success: false,
          error: "Category not found",
        }
      }

      // Validate business rules
      if (request.price <= 0) {
        return {
          success: false,
          error: "Price must be greater than 0",
        }
      }

      if (request.originalPrice && request.originalPrice <= request.price) {
        return {
          success: false,
          error: "Original price must be greater than current price",
        }
      }

      // Create product
      const productData = {
        name: request.name,
        description: request.description,
        price: request.price,
        originalPrice: request.originalPrice,
        category,
        images: request.images,
        sellerId,
        stock: request.stock,
        rating: 0,
        reviewCount: 0,
        tags: request.tags,
        isActive: true,
      }

      const product = await this.productRepository.create(productData)

      // Publish domain event
      const event: ProductCreatedEvent = {
        id: crypto.randomUUID(),
        type: "product.created",
        aggregateId: product.id,
        data: {
          productId: product.id,
          sellerId,
          name: product.name,
          price: product.price,
        },
        occurredAt: new Date(),
      }

      await this.eventBus.publish(event)

      return {
        success: true,
        data: product,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create product",
      }
    }
  }
}
