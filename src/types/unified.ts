export interface UnifiedEvent {

  merchantId: string

  source: string

  sourceRecordId: string

  entityType: string

  amount?: number

  status?: string

  metadata?: any

  rawPayload: any

  createdAt: Date
}