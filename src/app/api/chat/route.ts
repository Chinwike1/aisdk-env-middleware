import { llama3_1 } from '@/models'
import { wrappedModel } from '@/wrapped-models'
import {
  convertToModelMessages,
  UIMessage,
  ModelMessage,
  generateText,
  streamText,
  smoothStream,
} from 'ai'

// allow streaming response up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  console.log('App Messages: ', messages)

  const result = streamText({
    model: wrappedModel,
    messages: convertToModelMessages(messages),
    experimental_transform: smoothStream(),
  })

  // console.log(result.response.messages.at(-1)?.content)

  return result.toUIMessageStreamResponse()
  // return new Response(JSON.stringify(result), { status: 200 })
}
