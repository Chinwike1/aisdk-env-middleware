'use client'

import { PromptInput, PromptInputSubmit, PromptInputTextarea } from '@/components/ai-elements/prompt-input'
import React, { useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { Conversation, ConversationContent, ConversationScrollButton } from '@/components/ai-elements/conversation'
import { Message, MessageContent } from '@/components/ai-elements/message'
import { Response } from '@/components/ai-elements/response'

export default function Chat() {
  const [input, setInput] = useState('')
  const { messages, status, sendMessage } = useChat()

  return (
    <div className='w-full md:w-[800px] mx-auto border-b border-l-2 border-r-2 border-t-2 border-black rounded-2xl md:mt-24 h-screen md:h-[600px]'>
      <div className='flex flex-col h-full'>
        <Conversation>
          <ConversationContent>
            {messages.length === 0 ? (
              <div className='flex flex-col gap-20 justify-center items-center h-[400px]'>
                <span className='bg-yellow-300 px-3 py-1 text-sm rounded-lg text-yellow-800 font-semibold capitalize'>
                  {process.env.NODE_ENV}
                </span>
                <h2 className='text-center font-semibold text-2xl'>
                  Hi 🤖, <br /> How can I assist you today?
                </h2>
              </div>
            ) : (
              messages.map((message) => (
                <Message from={message.role} key={message.id}>
                  <MessageContent>
                    {message.parts.map((part, i) => {
                      switch (part.type) {
                        case 'text':
                          return <Response key={`${message.id}-${i}`}>{part.text}</Response>
                        default:
                          return null
                      }
                    })}
                  </MessageContent>
                </Message>
              ))
            )}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <PromptInput
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage({ text: input })
            setInput('')
          }}
          className='flex items-center border-2 border-black'
        >
          <PromptInputTextarea
            className='flex-1'
            autoFocus={true}
            onChange={(e) => setInput(e.currentTarget.value)}
            value={input}
          />
          <PromptInputSubmit disabled={!input} status={status} />
        </PromptInput>
      </div>
    </div>
  )
}
