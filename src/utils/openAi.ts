import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
const modelSet = process.env.OPENAI_MODEL || 'gpt-4.1'
export async function sendOpenAiInfos(prompt: string, content: string) {
  // content= "Especialista em geografia do Brasil."
  //   const prompt = `
  // Você é especialista em geografia do Brasil.
  // Dado o nome da cidade abaixo, liste os 5 principais bairros dessa cidade.
  // Nunca invente informações.

  // Cidade: ${cidade}
  // Resposta (apenas lista de bairros):
  //   `

  const response = await openai.chat.completions.create({
    model: modelSet,
    messages: [
      { role: 'system', content },
      { role: 'user', content: prompt },
    ],
    max_completion_tokens: 150,
  })

  console.log(
    JSON.stringify(response, null, 2),
    ' response aqui do choices openai'
  )
  console.log(JSON.stringify(response?.choices?.[0]?.message, null, 2))

  return response?.choices?.[0]?.message.content?.trim()
}
