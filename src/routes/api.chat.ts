import { createFileRoute } from '@tanstack/react-router'
import { chat, toServerSentEventsResponse } from '@tanstack/ai'
import { openRouterText } from '@tanstack/ai-openrouter'

const model = openRouterText('stepfun/step-3.5-flash:free')

export const Route = createFileRoute('/api/chat')({
  server: {
    handlers: {
        POST: async({ request })=>{
            const { messages, data: { conversationId } }= await request.json()
            try{
                const stream = chat({
                    adapter: model,
                    messages,
                    conversationId
                })
                return toServerSentEventsResponse(stream)
            }catch(err){ return Response.json({ message: 'Something went wrong!', status: 500 }) }
        }
    }
  }
})

