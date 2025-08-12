import type { IEventBus } from "@/domain/services/interfaces"
import type { DomainEvent } from "@/types/domain"

export class EventBusService implements IEventBus {
  private handlers: Map<string, Array<(event: DomainEvent) => Promise<void>>> = new Map()

  async publish(event: DomainEvent): Promise<void> {
    const handlers = this.handlers.get(event.type) || []

    // Execute all handlers concurrently
    await Promise.all(
      handlers.map((handler) =>
        handler(event).catch((error) => {
          console.error(`Error handling event ${event.type}:`, error)
          // In production, you might want to implement retry logic or dead letter queues
        }),
      ),
    )

    // Store event for audit/replay purposes
    await this.storeEvent(event)
  }

  subscribe(eventType: string, handler: (event: DomainEvent) => Promise<void>): void {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, [])
    }
    this.handlers.get(eventType)!.push(handler)
  }

  private async storeEvent(event: DomainEvent): Promise<void> {
    // Store event in database for audit trail and potential replay
    // Implementation depends on your database choice
    console.log("Storing event:", event)
  }
}
