import { agentQueue }
from "./queue"

export async function startScheduler() {

  await agentQueue.add(

    "refund-analysis",

    {},

    {
      repeat: {
        every: 60000
      }
    }
  )

  console.log(
    "Scheduler started"
  )
}