import { prisma }
from "../db/prisma"

import { buildCitation }
from "../utils/citations"

export async function getTickets() {

  const tickets =
    await prisma.unifiedEvent.findMany({

      where: {
        entityType: "ticket"
      }
    })

  return tickets.map(ticket => ({

    subject:
      (ticket.metadata as any)
        ?.subject,

    priority:
      (ticket.metadata as any)
        ?.priority,

    citation:
      buildCitation(
        ticket.source,
        ticket.sourceRecordId
      )
  }))
}