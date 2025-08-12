// Presentation Layer - Server Actions
"use server"

import { revalidatePath } from "next/cache"
import { addToCartUseCase } from "@/lib/dependency-injection"
import type { AddToCartRequest } from "@/types/application"

export async function addToCartAction(formData: FormData) {
  try {
    const productId = formData.get("productId") as string
    const quantity = Number.parseInt(formData.get("quantity") as string)
    const userId = formData.get("userId") as string | undefined
    const sessionId = formData.get("sessionId") as string | undefined

    if (!productId || !quantity) {
      return {
        success: false,
        error: "Product ID and quantity are required",
      }
    }

    const request: AddToCartRequest = {
      productId,
      quantity,
      userId,
      sessionId,
    }

    const useCase = addToCartUseCase()
    const result = await useCase.execute(request)

    if (result.success) {
      revalidatePath("/cart")
      revalidatePath("/products")
    }

    return result
  } catch (error) {
    console.error("Error adding to cart:", error)
    return {
      success: false,
      error: "Failed to add item to cart",
    }
  }
}

export async function updateCartItemAction(formData: FormData) {
  // Similar implementation for updating cart items
}

export async function removeFromCartAction(formData: FormData) {
  // Similar implementation for removing cart items
}
