import { Heading } from '@/components/selia/heading'
import { IconBox } from '@/components/selia/icon-box'
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/selia/item'
import { Separator } from '@/components/selia/separator'
import { Stack } from '@/components/selia/stack'
import { Textarea } from '@/components/selia/textarea'
import { createFileRoute } from '@tanstack/react-router'
import { BotIcon, UserIcon } from 'lucide-react'
import React, { useRef } from 'react'
import { fetchServerSentEvents, useChat } from '@tanstack/ai-react'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const formRef = useRef<HTMLFormElement>(null)
  const { messages, sendMessage } = useChat({
    connection: fetchServerSentEvents('/api/chat')
  })

  function handleKeydown(keyEvent: React.KeyboardEvent){
    if(keyEvent.key == "Enter" && !keyEvent.shiftKey){
      keyEvent.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = formData.get('prompt') as string
    sendMessage(data)
  }

  return (
      <div className="content max-w-md w-full mx-auto py-6 flex flex-col h-dvh overflow-hidden px-6">
        <Heading>AI Assistant</Heading>
        <Separator className="my-6"/>
        <div className="flex-1 overflow-y-auto scheme-dark">

        <Stack className='*:p-0'>
          { messages.length > 0 && messages.map(message=>{
            return (

          <Item variant={'plain'}>
            <ItemMedia>
              <IconBox variant={message.role == "user" ? 'primary' : 'danger'} circle>
                {message.role == "user" ? <UserIcon/> : <BotIcon/>}
              </IconBox>
            </ItemMedia>
            <ItemContent>
                <ItemTitle>{message.role}</ItemTitle>
                { message.parts.map(part=>{
                  return <ItemDescription>{part.type == "text" && part.content}</ItemDescription>
                }) }
            </ItemContent>
          </Item>

            )
          }) }
        </Stack>

        </div>
        <form className='mt-4' onKeyDown={handleKeydown} ref={formRef} onSubmit={handleSubmit}>
            <Textarea placeholder='Ask AI Anything ...' name='prompt'/>
        </form>
      </div>
  )
}
