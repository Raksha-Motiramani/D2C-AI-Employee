import { askLLM }
from "./ollama.service"

import { detectIntent }
from "./router"

import { getRefunds }
from "../tools/getRefunds"

import { getTickets }
from "../tools/getTickets"

import { getOrders }
from "../tools/getOrders"

export async function chatWithAI(
  userMessage: string
) {

  const intent =
    detectIntent(userMessage)

  let evidence: any = []

  switch (intent) {

    case "refunds":

      evidence =
        await getRefunds()

      break

    case "tickets":

      evidence =
        await getTickets()

      break

    case "orders":

      evidence =
        await getOrders()

      break
  }

  const prompt = `

You are an AI business analyst.

User Question:
${userMessage}

Evidence:
${JSON.stringify(evidence, null, 2)}

Rules:
1. Use ONLY provided evidence.
2. Never invent numbers.
3. Every numerical claim must include citations.
4. Mention operational insights.
5. Keep answer concise.
`

  return await askLLM(prompt)
}