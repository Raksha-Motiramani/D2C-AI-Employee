import { Connector }
from "../types/connector"

import { UnifiedEvent }
from "../types/unified"

import { mockZendeskTickets }
from "../mock/zendesk"

export class ZendeskConnector
implements Connector {

  async sync():
    Promise<UnifiedEvent[]> {

    return mockZendeskTickets.map(ticket => ({

      merchantId:
        "merchant_1",

      source:
        "zendesk",

      sourceRecordId:
        ticket.id,

      entityType:
        "ticket",

      status:
        ticket.status,

      metadata: {

        subject:
          ticket.subject,

        priority:
          ticket.priority
      },

      rawPayload:
        ticket,

      createdAt:
        new Date(ticket.created_at)
    }))
  }
}