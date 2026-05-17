import { prisma }
from "../db/prisma"

import { UnifiedEvent }
from "../types/unified"

export async function saveEvents(
  events: UnifiedEvent[]
) {

  for (const event of events) {

    await prisma.unifiedEvent.upsert({

      where: {

        merchantId_source_sourceRecordId: {

          merchantId:
            event.merchantId,

          source:
            event.source,

          sourceRecordId:
            event.sourceRecordId
        }
      },

      update: {

        status:
          event.status,

        metadata:
          event.metadata
      },

      create: {

        merchantId:
          event.merchantId,

        source:
          event.source,

        sourceRecordId:
          event.sourceRecordId,

        entityType:
          event.entityType,

        amount:
          event.amount,

        status:
          event.status,

        metadata:
          event.metadata,

        rawPayload:
          event.rawPayload,

        createdAt:
          event.createdAt
      }
    })
  }
}