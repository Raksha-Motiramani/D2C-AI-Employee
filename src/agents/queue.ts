import { Queue }
from "bullmq"

import { redis }
from "../db/redis"

export const agentQueue =
  new Queue(
    "agent-queue",
    {
      connection: redis
    }
  )