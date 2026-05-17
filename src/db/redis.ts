import IORedis from "ioredis"

export const redis =
  new IORedis({

    host: "localhost",

    port: 6380,

    maxRetriesPerRequest: null
  })