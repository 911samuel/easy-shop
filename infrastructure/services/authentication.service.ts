// Infrastructure Layer - Service Implementations
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import type { IAuthenticationService } from "@/domain/services/interfaces"
import type { User } from "@/types/domain"

export class AuthenticationService implements IAuthenticationService {
  private readonly jwtSecret: string
  private readonly jwtRefreshSecret: string
  private readonly jwtExpiresIn: string
  private readonly jwtRefreshExpiresIn: string

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || "your-secret-key"
    this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key"
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || "15m"
    this.jwtRefreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "7d"
  }

  async hashPassword(password: string): Promise<string> {
    try {
      const saltRounds = 12
      return await bcrypt.hash(password, saltRounds)
    } catch (error) {
      throw new Error(`Failed to hash password: ${error}`)
    }
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    try {
      return await bcrypt.compare(password, hash)
    } catch (error) {
      throw new Error(`Failed to verify password: ${error}`)
    }
  }

  async generateTokens(user: User): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      }

      const accessToken = jwt.sign(payload, this.jwtSecret, {
        expiresIn: this.jwtExpiresIn,
        issuer: "shopeasy",
        audience: "shopeasy-users",
      })

      const refreshToken = jwt.sign({ userId: user.id }, this.jwtRefreshSecret, {
        expiresIn: this.jwtRefreshExpiresIn,
        issuer: "shopeasy",
        audience: "shopeasy-users",
      })

      return { accessToken, refreshToken }
    } catch (error) {
      throw new Error(`Failed to generate tokens: ${error}`)
    }
  }

  async verifyToken(token: string): Promise<{ userId: string; email: string } | null> {
    try {
      const decoded = jwt.verify(token, this.jwtSecret, {
        issuer: "shopeasy",
        audience: "shopeasy-users",
      }) as any

      return {
        userId: decoded.userId,
        email: decoded.email,
      }
    } catch (error) {
      return null
    }
  }

  async refreshTokens(refreshToken: string): Promise<{ accessToken: string; refreshToken: string } | null> {
    try {
      const decoded = jwt.verify(refreshToken, this.jwtRefreshSecret, {
        issuer: "shopeasy",
        audience: "shopeasy-users",
      }) as any

      // In a real implementation, you would fetch the user from the database
      // and generate new tokens
      const user = { id: decoded.userId, email: "", role: "customer" } as User
      return await this.generateTokens(user)
    } catch (error) {
      return null
    }
  }
}
