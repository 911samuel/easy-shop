import type { IOrderRepository, ICartRepository, IProductRepository } from "@/domain/repositories/interfaces"
import type { IPaymentService, IInventoryService, IEventBus } from "@/domain/services/interfaces"
import type { CreateOrderRequest, ServiceResult } from "@/types/application"
import type { Order, OrderItem, OrderPlacedEvent } from "@/types/domain"

export class CreateOrderUseCase {
  constructor(
    private orderRepository: IOrderRepository,
    private cartRepository: ICartRepository,
    private productRepository: IProductRepository,
    private paymentService: IPaymentService,
    private inventoryService: IInventoryService,
    private eventBus: IEventBus,
  ) {}

  async execute(request: CreateOrderRequest): Promise<ServiceResult<Order>> {
    try {
      // Validate and prepare order items
      const orderItems: OrderItem[] = []
      let totalAmount = 0

      for (const item of request.items) {
        const product = await this.productRepository.findById(item.productId)
        if (!product || !product.isActive) {
          return {
            success: false,
            error: `Product ${item.productId} not found or not available`,
          }
        }

        // Check inventory
        const isAvailable = await this.inventoryService.checkAvailability(item.productId, item.quantity)
        if (!isAvailable) {
          return {
            success: false,
            error: `Insufficient stock for product ${product.name}`,
          }
        }

        const itemTotal = product.price * item.quantity
        totalAmount += itemTotal

        orderItems.push({
          productId: item.productId,
          productName: product.name,
          quantity: item.quantity,
          price: product.price,
          totalPrice: itemTotal,
        })
      }

      // Process payment
      const paymentResult = await this.paymentService.processPayment(totalAmount, request.paymentMethod)

      if (!paymentResult.success) {
        return {
          success: false,
          error: paymentResult.error || "Payment failed",
        }
      }

      // Reserve inventory
      for (const item of request.items) {
        await this.inventoryService.reserveStock(item.productId, item.quantity)
      }

      // Create order
      const order = await this.orderRepository.create({
        userId: request.userId,
        items: orderItems,
        totalAmount,
        status: "confirmed",
        shippingAddress: request.shippingAddress,
        billingAddress: request.billingAddress,
        paymentMethod: request.paymentMethod,
      })

      // Clear user's cart
      const cart = await this.cartRepository.findByUserId(request.userId)
      if (cart) {
        await this.cartRepository.clear(cart.id)
      }

      // Publish domain event
      const event: OrderPlacedEvent = {
        id: crypto.randomUUID(),
        type: "order.placed",
        aggregateId: order.id,
        data: {
          orderId: order.id,
          userId: request.userId,
          totalAmount,
          items: orderItems,
        },
        occurredAt: new Date(),
      }

      await this.eventBus.publish(event)

      return {
        success: true,
        data: order,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create order",
      }
    }
  }
}
