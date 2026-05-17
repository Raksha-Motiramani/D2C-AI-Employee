import express from "express"

import dotenv from "dotenv"

import syncRoutes from "./api/sync.routes"

import chatRoutes from "./api/chat.routes"

import "./agents/worker"

import { startScheduler } from "./agents/scheduler"

startScheduler()

dotenv.config()

const app = express()

app.use(express.json())

app.get("/health", (_, res) => {

  res.json({
    success: true
  })
})

const PORT =
  process.env.PORT || 3000

app.listen(PORT, () => {

  console.log(
    `Server running on ${PORT}`
  )
})

app.use("/api", syncRoutes)

app.use("/api", chatRoutes)