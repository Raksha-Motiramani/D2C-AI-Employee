import { Router }
from "express"

import { ingestAll }
from "../services/ingestion.service"

const router = Router()

router.post(
  "/sync",
  async (_, res) => {

    await ingestAll()

    res.json({
      success: true
    })
  }
)

export default router