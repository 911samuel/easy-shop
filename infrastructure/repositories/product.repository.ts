// Infrastructure Layer - Repository Implementations
import type { IProductRepository } from "@/domain/repositories/interfaces"
import type { Product } from "@/types/domain"
import type { ProductSearchRequest, PaginatedResult } from "@/types/application"

export class ProductRepository implements IProductRepository {
  constructor(private db: any) {} // Database connection

  async findById(id: string): Promise<Product | null> {
    try {
      const result = await this.db.query("SELECT * FROM products WHERE id = $1 AND is_active = true", [id])
      return result.rows[0] ? this.mapToProduct(result.rows[0]) : null
    } catch (error) {
      throw new Error(`Failed to find product: ${error}`)
    }
  }

  async findMany(request: ProductSearchRequest): Promise<PaginatedResult<Product>> {
    try {
      let query = "SELECT * FROM products WHERE is_active = true"
      const params: any[] = []
      let paramCount = 0

      // Build dynamic query based on search criteria
      if (request.query) {
        paramCount++
        query += ` AND (name ILIKE $${paramCount} OR description ILIKE $${paramCount})`
        params.push(`%${request.query}%`)
      }

      if (request.categoryId) {
        paramCount++
        query += ` AND category_id = $${paramCount}`
        params.push(request.categoryId)
      }

      if (request.minPrice) {
        paramCount++
        query += ` AND price >= $${paramCount}`
        params.push(request.minPrice)
      }

      if (request.maxPrice) {
        paramCount++
        query += ` AND price <= $${paramCount}`
        params.push(request.maxPrice)
      }

      // Add sorting
      const sortColumn = this.getSortColumn(request.sortBy || "created")
      const sortOrder = request.sortOrder || "desc"
      query += ` ORDER BY ${sortColumn} ${sortOrder.toUpperCase()}`

      // Add pagination
      const page = request.page || 1
      const limit = request.limit || 12
      const offset = (page - 1) * limit

      paramCount++
      query += ` LIMIT $${paramCount}`
      params.push(limit)

      paramCount++
      query += ` OFFSET $${paramCount}`
      params.push(offset)

      // Execute query
      const result = await this.db.query(query, params)

      // Get total count
      const countQuery = query
        .replace(/SELECT \*/, "SELECT COUNT(*)")
        .replace(/ORDER BY.*$/, "")
        .replace(/LIMIT.*$/, "")
      const countResult = await this.db.query(countQuery, params.slice(0, -2))
      const totalCount = Number.parseInt(countResult.rows[0].count)

      const products = result.rows.map((row) => this.mapToProduct(row))

      return {
        items: products,
        totalCount,
        page,
        pageSize: limit,
        totalPages: Math.ceil(totalCount / limit),
      }
    } catch (error) {
      throw new Error(`Failed to search products: ${error}`)
    }
  }

  async findByCategory(categoryId: string, limit = 10): Promise<Product[]> {
    try {
      const result = await this.db.query(
        "SELECT * FROM products WHERE category_id = $1 AND is_active = true ORDER BY created_at DESC LIMIT $2",
        [categoryId, limit],
      )
      return result.rows.map((row) => this.mapToProduct(row))
    } catch (error) {
      throw new Error(`Failed to find products by category: ${error}`)
    }
  }

  async findBySeller(sellerId: string): Promise<Product[]> {
    try {
      const result = await this.db.query("SELECT * FROM products WHERE seller_id = $1 ORDER BY created_at DESC", [
        sellerId,
      ])
      return result.rows.map((row) => this.mapToProduct(row))
    } catch (error) {
      throw new Error(`Failed to find products by seller: ${error}`)
    }
  }

  async create(product: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> {
    try {
      const result = await this.db.query(
        `
        INSERT INTO products (
          name, description, price, original_price, category_id, images, 
          seller_id, stock, rating, review_count, tags, is_active
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        RETURNING *
      `,
        [
          product.name,
          product.description,
          product.price,
          product.originalPrice,
          product.category.id,
          JSON.stringify(product.images),
          product.sellerId,
          product.stock,
          product.rating,
          product.reviewCount,
          JSON.stringify(product.tags),
          product.isActive,
        ],
      )

      return this.mapToProduct(result.rows[0])
    } catch (error) {
      throw new Error(`Failed to create product: ${error}`)
    }
  }

  async update(id: string, data: Partial<Product>): Promise<Product> {
    try {
      const setClauses: string[] = []
      const params: any[] = []
      let paramCount = 0

      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
          paramCount++
          setClauses.push(`${this.getColumnName(key)} = $${paramCount}`)
          params.push(value)
        }
      })

      paramCount++
      params.push(id)

      const query = `
        UPDATE products 
        SET ${setClauses.join(", ")}, updated_at = NOW()
        WHERE id = $${paramCount}
        RETURNING *
      `

      const result = await this.db.query(query, params)
      return this.mapToProduct(result.rows[0])
    } catch (error) {
      throw new Error(`Failed to update product: ${error}`)
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.db.query("UPDATE products SET is_active = false WHERE id = $1", [id])
    } catch (error) {
      throw new Error(`Failed to delete product: ${error}`)
    }
  }

  async updateStock(id: string, quantity: number): Promise<void> {
    try {
      await this.db.query("UPDATE products SET stock = stock - $1 WHERE id = $2", [quantity, id])
    } catch (error) {
      throw new Error(`Failed to update stock: ${error}`)
    }
  }

  private mapToProduct(row: any): Product {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      price: Number.parseFloat(row.price),
      originalPrice: row.original_price ? Number.parseFloat(row.original_price) : undefined,
      category: {
        id: row.category_id,
        name: row.category_name || "",
        slug: row.category_slug || "",
        isActive: true,
      },
      images: JSON.parse(row.images || "[]"),
      sellerId: row.seller_id,
      stock: Number.parseInt(row.stock),
      rating: Number.parseFloat(row.rating || "0"),
      reviewCount: Number.parseInt(row.review_count || "0"),
      tags: JSON.parse(row.tags || "[]"),
      isActive: row.is_active,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }
  }

  private getSortColumn(sortBy: string): string {
    const columnMap: Record<string, string> = {
      price: "price",
      rating: "rating",
      created: "created_at",
      name: "name",
    }
    return columnMap[sortBy] || "created_at"
  }

  private getColumnName(field: string): string {
    const columnMap: Record<string, string> = {
      originalPrice: "original_price",
      categoryId: "category_id",
      sellerId: "seller_id",
      reviewCount: "review_count",
      isActive: "is_active",
    }
    return columnMap[field] || field
  }
}
