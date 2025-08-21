import { ollama as ollamaProvider } from 'ai-sdk-ollama'
import { createOpenAI } from '@ai-sdk/openai'
import { createAnthropic } from '@ai-sdk/anthropic'
import { createXai } from '@ai-sdk/xai'

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const xai = createXai({
  apiKey: process.env.XAI_API_KEY,
})

// Local models
export const qwen3 = ollamaProvider('qwen3:latest')
export const llama3_1 = ollamaProvider('llama3.1:latest')
export const deepseek_r1 = ollamaProvider('deepseek-r1:7b')
export const gptOss = ollamaProvider('gpt-oss:latest')

// Production models
export const gpt4o = openai('gpt-4o')
export const gpt4oMini = openai('gpt-4o-mini')
export const openaiEmbedding = openai.embedding('text-embedding-3-small')
export const claud3_5_sonnet = anthropic('claude-3-5-sonnet-latest')
export const xai_grok = xai('grok-4-latest')
