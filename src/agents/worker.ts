import { Worker }
from "bullmq"

import { redis }
from "../db/redis"

import { runRefundAgent }
from "./refund.agent"

new Worker(

  "agent-queue",

  async () => {

    await runRefundAgent()
  },

  {
    connection: redis
  }
)

console.log(
  "Agent worker started"
)