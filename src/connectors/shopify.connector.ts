import { Connector }
from "../types/connector"

import { UnifiedEvent }
from "../types/unified"

import { mockShopifyOrders }
from "../mock/shopify"

export class ShopifyConnector
implements Connector {

  async sync():
    Promise<UnifiedEvent[]> {

    return mockShopifyOrders.map(order => ({

      merchantId:
        "merchant_1",

      source:
        "shopify",

      sourceRecordId:
        order.id,

      entityType:
        "order",

      amount:
        Number(order.total_price),

      status:
        order.financial_status,

      metadata: {},

      rawPayload:
        order,

      createdAt:
        new Date(order.created_at)
    }))
  }
}