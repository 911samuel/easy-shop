import type { ICartRepository, IProductRepository } from "@/domain/repositories/interfaces"
import type { IInventoryService } from "@/domain/services/interfaces"
import type { AddToCartRequest, ServiceResult } from "@/types/application"
import type { Cart, CartItem } from "@/types/domain"

export class AddToCartUseCase {
  constructor(
    private cartRepository: ICartRepository,
    private productRepository: IProductRepository,
    private inventoryService: IInventoryService,
  ) {}

  async execute(request: AddToCartRequest): Promise<ServiceResult<Cart>> {
    try {
      // Validate product exists and is active
      const product = await this.productRepository.findById(request.productId)
      if (!product || !product.isActive) {
        return {
          success: false,
          error: "Product not found or not available",
        }
      }

      // Check inventory
      const isAvailable = await this.inventoryService.checkAvailability(request.productId, request.quantity)
      if (!isAvailable) {
        return {
          success: false,
          error: "Insufficient stock",
        }
      }

      // Find or create cart
      let cart: Cart | null = null
      if (request.userId) {
        cart = await this.cartRepository.findByUserId(request.userId)
      } else if (request.sessionId) {
        cart = await this.cartRepository.findBySessionId(request.sessionId)
      }

      if (!cart) {
        cart = await this.cartRepository.create({
          userId: request.userId,
          sessionId: request.sessionId,
          items: [],
          totalAmount: 0,
        })
      }

      // Add or update item
      const existingItemIndex = cart.items.findIndex((item) => item.productId === request.productId)

      if (existingItemIndex >= 0) {
        // Update existing item
        const newQuantity = cart.items[existingItemIndex].quantity + request.quantity
        cart = await this.cartRepository.updateItem(cart.id, request.productId, newQuantity)
      } else {
        // Add new item
        const cartItem: CartItem = {
          productId: request.productId,
          quantity: request.quantity,
          price: product.price,
          addedAt: new Date(),
        }
        cart = await this.cartRepository.addItem(cart.id, cartItem)
      }

      return {
        success: true,
        data: cart,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to add item to cart",
      }
    }
  }
}
