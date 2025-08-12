// Middleware for Authentication
import { type NextRequest, NextResponse } from "next/server"
import { DIContainer } from "@/lib/dependency-injection"
import type { IAuthenticationService } from "@/domain/services/interfaces"

export async function authMiddleware(request: NextRequest) {
  const authService = DIContainer.getInstance().get<IAuthenticationService>("IAuthenticationService")

  const token = request.headers.get("authorization")?.replace("Bearer ", "")

  if (!token) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 })
  }

  const payload = await authService.verifyToken(token)

  if (!payload) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }

  // Add user info to request headers for downstream handlers
  const response = NextResponse.next()
  response.headers.set("x-user-id", payload.userId)
  response.headers.set("x-user-email", payload.email)

  return response
}
