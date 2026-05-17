import { Router }
from "express"

import { chatWithAI }
from "../llm/chat.service"

const router = Router()

router.post(
  "/chat",
  async (req, res) => {

    const { message } =
      req.body

    const response =
      await chatWithAI(message)

    res.json({
      success: true,
      response
    })
  }
)

export default router