import { prisma }
from "../db/prisma"

import { askLLM }
from "../llm/ollama.service"

import { buildCitation }
from "../utils/citations"

export async function runRefundAgent() {

  const refunds =
    await prisma.unifiedEvent.findMany({

      where: {
        status: "refunded"
      }
    })

  const tickets =
    await prisma.unifiedEvent.findMany({

      where: {
        entityType: "ticket"
      }
    })

  const refundEvidence =
    refunds.map(refund => ({

      amount:
        refund.amount,

      citation:
        buildCitation(
          refund.source,
          refund.sourceRecordId
        )
    }))

  const ticketEvidence =
    tickets.map(ticket => ({

      subject:
        (ticket.metadata as any)
          ?.subject,

      citation:
        buildCitation(
          ticket.source,
          ticket.sourceRecordId
        )
    }))

  const prompt = `

You are an autonomous AI operations analyst.

Refund Evidence:
${JSON.stringify(refundEvidence, null, 2)}

Support Ticket Evidence:
${JSON.stringify(ticketEvidence, null, 2)}

Tasks:
1. Detect operational issues.
2. Correlate refunds with support complaints.
3. Recommend one operational action.
4. Use citations.
5. Keep concise.
`

  const recommendation =
    await askLLM(prompt)

  const findings = {

    refundCount:
      refunds.length,

    ticketCount:
      tickets.length
  }

  await prisma.agentRun.create({

    data: {

      agentName:
        "refund-spike-agent",

      status:
        "completed",

      findings,

      recommendation,

      reasoning:
        "Detected refund activity and correlated support complaints."
    }
  })

  console.log(
    "Agent completed"
  )

  console.log(
    recommendation
  )
}