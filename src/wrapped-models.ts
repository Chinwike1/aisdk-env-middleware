import {
  wrapLanguageModel,
  extractReasoningMiddleware,
  simulateStreamingMiddleware,
} from 'ai'
import type { LanguageModelV2Middleware } from '@ai-sdk/provider'
import {
  gpt4o,
  claud3_5_sonnet,
  qwen3,
  gptOss,
  llama3_1,
  gpt4oMini,
} from '@/models'

const environmentAwareMiddleware: LanguageModelV2Middleware = {
  transformParams: async ({ type, params }) => {
    // console.log('Params: ', params)
    return params
  },
  wrapGenerate: async ({ doGenerate, model, params }) => {
    console.log(
      `🚀 Routing request to ${process.env.NODE_ENV} environment. Model: ${model.modelId}`
    )
    const result = await doGenerate()
    return result
  },
  wrapStream: async ({ doStream, model, params }) => {
    console.log(
      `🚀 Routing request to ${process.env.NODE_ENV} environment. Model: ${model.modelId}`
    )
    const result = await doStream()
    return result
  },
}

export const wrappedModel = wrapLanguageModel({
  model: getModelByEnvironment(),
  middleware: [
    environmentAwareMiddleware,
    simulateStreamingMiddleware(),
    extractReasoningMiddleware({ tagName: 'think' }),
  ],
})

export function getModelByEnvironment() {
  const env = process.env.NODE_ENV || 'development'

  switch (env) {
    case 'development':
      // Use Ollama for local development
      return llama3_1

    case 'production':
      // Preferred production provider
      if (process.env.ANTHROPIC_API_KEY) {
        return claud3_5_sonnet
      } else if (process.env.OPENAI_API_KEY) {
        return gpt4o
      }
      throw new Error('No production API key found')

    default:
      return llama3_1
  }
}
