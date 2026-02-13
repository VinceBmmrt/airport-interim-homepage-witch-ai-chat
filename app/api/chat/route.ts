import { NextRequest } from "next/server"

const N8N_WEBHOOK_URL =
  "https://n8n.i-interim.com/webhook/20c2f404-026a-4b31-8d46-b2efbedee909/chat"

export const runtime = "edge"

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json()

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      )
    }

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chatInput: message,
        sessionId: sessionId || "default",
      }),
    })

    if (!response.ok || !response.body) {
      return new Response(
        JSON.stringify({ output: "Desole, une erreur est survenue. Veuillez reessayer." }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    }

    // Stream the n8n response to the client in real time.
    // n8n sends space-separated JSON objects like:
    // {"type":"begin",...} {"type":"item","content":"word",...} {"type":"end",...}
    // We parse each top-level JSON object on the fly, extract "item" content,
    // and forward it as a text/event-stream.
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    const encoder = new TextEncoder()

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = ""

        function flushObjects() {
          // Extract complete top-level JSON objects from the buffer
          let depth = 0
          let start = -1
          let consumed = 0

          for (let i = 0; i < buffer.length; i++) {
            const ch = buffer[i]
            if (ch === "{") {
              if (depth === 0) start = i
              depth++
            } else if (ch === "}") {
              depth--
              if (depth === 0 && start !== -1) {
                const objStr = buffer.substring(start, i + 1)
                consumed = i + 1
                try {
                  const parsed = JSON.parse(objStr)
                  if (parsed.type === "item" && parsed.content != null) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ content: parsed.content })}\n\n`)
                    )
                  }
                } catch {
                  // Skip unparseable
                }
                start = -1
              }
            }
          }

          if (consumed > 0) {
            buffer = buffer.substring(consumed)
          }
        }

        try {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            buffer += decoder.decode(value, { stream: true })
            flushObjects()
          }
          // Flush remaining
          if (buffer.trim()) {
            flushObjects()
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"))
          controller.close()
        } catch {
          controller.enqueue(encoder.encode("data: [DONE]\n\n"))
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return new Response(
      JSON.stringify({ output: "Desole, une erreur est survenue. Veuillez reessayer." }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )
  }
}
