import { Connector }
from "../types/connector"

import { UnifiedEvent }
from "../types/unified"

import { mockStripePayments }
from "../mock/stripe"

export class StripeConnector
implements Connector {

  async sync():
    Promise<UnifiedEvent[]> {

    return mockStripePayments.map(payment => ({

      merchantId:
        "merchant_1",

      source:
        "stripe",

      sourceRecordId:
        payment.id,

      entityType:
        "payment",

      amount:
        payment.amount,

      status:
        payment.status,

      metadata: {},

      rawPayload:
        payment,

      createdAt:
        new Date(payment.created)
    }))
  }
}