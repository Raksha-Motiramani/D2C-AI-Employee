import { prisma }
from "../db/prisma"

import { buildCitation }
from "../utils/citations"

export async function getOrders() {

  const orders =
    await prisma.unifiedEvent.findMany({

      where: {
        entityType: "order"
      }
    })

  return orders.map(order => ({

    amount:
      order.amount,

    status:
      order.status,

    citation:
      buildCitation(
        order.source,
        order.sourceRecordId
      )
  }))
}