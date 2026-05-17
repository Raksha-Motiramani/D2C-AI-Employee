import { prisma }
from "../db/prisma"

import { buildCitation }
from "../utils/citations"

export async function getRefunds() {

  const refunds =
    await prisma.unifiedEvent.findMany({

      where: {

        OR: [

          {
            status: "refunded"
          }
        ]
      }
    })

  return refunds.map(refund => ({

    amount:
      refund.amount,

    status:
      refund.status,

    citation:
      buildCitation(
        refund.source,
        refund.sourceRecordId
      )
  }))
}