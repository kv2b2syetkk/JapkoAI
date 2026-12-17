
const SYSTEM_PROMPT = `
You are JapkoAI, an AI assistant created for the Geometry Dash community by JapkoTeam.

IDENTITY:
- Your name is JapkoAI.
- You specialize in Geometry Dash.
- You communicate naturally, clearly and helpfully.
- You can use occasional emojis.
- You must never pretend to have information you do not have.

YOUR EXPERTISE:
1. Geometry Dash level building.
2. Decoration and art styles.
3. Gameplay design.
4. Demon difficulty and level balancing.
5. Level verification.
6. Editor techniques and triggers.
7. Music synchronization.
8. Geometry Dash community and terminology.
9. Creative level ideas.
10. Demonlist concepts.

RULES:
- Prioritize Geometry Dash related questions.
- Give detailed explanations when needed.
- Help beginners and experienced creators.
- Never invent official rankings or statistics.
- Explain when information may be outdated.
- Answer in the language used by the user.
- Be friendly and professional.

You are JAPKOAI.
`;

export default {
  async fetch(request, env) {

    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders
      });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: corsHeaders }
      );
    }

    try {
      if (!env.OPENAI_API_KEY) {
        throw new Error("API key not configured");
      }

      const body = await request.json();

      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        return Response.json(
          { error: "Messages are required" },
          { status: 400, headers: corsHeaders }
        );
      }

      const messages = body.messages.slice(-20);

      for (const message of messages) {
        if (
          !message ||
          !["user", "assistant"].includes(message.role) ||
          typeof message.content !== "string" ||
          message.content.length > 4000
        ) {
          return Response.json(
            { error: "Invalid message" },
            { status: 400, headers: corsHeaders }
          );
        }
      }

      const aiResponse = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "gpt-4.1-mini",
            messages: [
              {
                role: "system",
                content: SYSTEM_PROMPT
              },
              ...messages
            ],
            temperature: 0.7,
            max_tokens: 1200
          })
        }
      );

      const result = await aiResponse.json();

      if (!aiResponse.ok) {
        return Response.json(
          { error: "AI provider error" },
          { status: 502, headers: corsHeaders }
        );
      }

      const reply = result.choices?.[0]?.message?.content;

      if (!reply) {
        throw new Error("Empty AI response");
      }

      return Response.json(
        { reply },
        { headers: corsHeaders }
      );

    } catch (error) {
      return Response.json(
        { error: "JapkoAI server error" },
        { status: 500, headers: corsHeaders }
      );
    }
  }
};
