import axios from "axios"

export async function askLLM(
  prompt: string
) {

  const response =
    await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "qwen2.5:7b",

        prompt,

        stream: false
      }
    )

  return response.data.response
}