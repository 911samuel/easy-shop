import { AuthenticationService } from "@/infrastructure/services/authentication.service";
import { EventBusService } from "@/infrastructure/services/event-bus.service";

import { GetProductsUseCase } from "@/use-cases/product/get-products.use-case";
import { CreateProductUseCase } from "@/use-cases/product/create-product.use-case";
import { AddToCartUseCase } from "@/use-cases/cart/add-to-cart.use-case";
import { CreateOrderUseCase } from "@/use-cases/order/create-order.use-case";

// Container for dependency injection
export class DIContainer {
  private static instance: DIContainer;
  private services: Map<string, any> = new Map();

  private constructor() {
    this.registerServices();
  }

  static getInstance(): DIContainer {
    if (!DIContainer.instance) {
      DIContainer.instance = new DIContainer();
    }
    return DIContainer.instance;
  }

  private registerServices(): void {
    // Infrastructure Services
    this.services.set("IAuthenticationService", new AuthenticationService());
    this.services.set("IEventBus", new EventBusService());

    // Repositories (would be initialized with actual database connections)
    // this.services.set('IProductRepository', new ProductRepository(db))

    // Use Cases
    this.services.set(
      "GetProductsUseCase",
      () =>
        new GetProductsUseCase(
          this.get("IProductRepository"),
          this.get("ICategoryRepository")
        )
    );

    this.services.set(
      "CreateProductUseCase",
      () =>
        new CreateProductUseCase(
          this.get("IProductRepository"),
          this.get("ICategoryRepository"),
          this.get("IEventBus")
        )
    );

    this.services.set(
      "AddToCartUseCase",
      () =>
        new AddToCartUseCase(
          this.get("ICartRepository"),
          this.get("IProductRepository"),
          this.get("IInventoryService")
        )
    );

    this.services.set(
      "CreateOrderUseCase",
      () =>
        new CreateOrderUseCase(
          this.get("IOrderRepository"),
          this.get("ICartRepository"),
          this.get("IProductRepository"),
          this.get("IPaymentService"),
          this.get("IInventoryService"),
          this.get("IEventBus")
        )
    );
  }

  get<T>(key: string): T {
    const service = this.services.get(key);
    if (!service) {
      throw new Error(`Service ${key} not found`);
    }

    // If service is a factory function, call it
    if (typeof service === "function") {
      return service();
    }

    return service;
  }

  register<T>(key: string, service: T): void {
    this.services.set(key, service);
  }
}

// Convenience functions for getting services
export const getProductsUseCase = () =>
  DIContainer.getInstance().get<GetProductsUseCase>("GetProductsUseCase");
export const createProductUseCase = () =>
  DIContainer.getInstance().get<CreateProductUseCase>("CreateProductUseCase");
export const addToCartUseCase = () =>
  DIContainer.getInstance().get<AddToCartUseCase>("AddToCartUseCase");
export const createOrderUseCase = () =>
  DIContainer.getInstance().get<CreateOrderUseCase>("CreateOrderUseCase");
