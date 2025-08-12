// Custom Hook for Client-side Data Fetching with SWR
"use client"

import useSWR from "swr"
import type { ProductSearchRequest, ProductSearchResponse } from "@/types/application"

const fetcher = async (url: string): Promise<ProductSearchResponse> => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }
  return response.json()
}

export function useProducts(searchParams: ProductSearchRequest) {
  const queryString = new URLSearchParams()

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryString.append(key, value.toString())
    }
  })

  const { data, error, isLoading, mutate } = useSWR(`/api/products?${queryString.toString()}`, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 5000, // 5 seconds
  })

  return {
    products: data?.products || [],
    pagination: data
      ? {
          totalCount: data.totalCount,
          page: data.page,
          totalPages: data.totalPages,
          hasNextPage: data.hasNextPage,
          hasPreviousPage: data.hasPreviousPage,
        }
      : null,
    isLoading,
    error,
    mutate,
  }
}

export function useProduct(productId: string) {
  const { data, error, isLoading } = useSWR(productId ? `/api/products/${productId}` : null, fetcher)

  return {
    product: data,
    isLoading,
    error,
  }
}
