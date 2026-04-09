// Import instrumentation setup FIRST
import { provider } from "./otel-setup.js";

// Now import OpenAI - instrumentation should patch it
import OpenAI from "openai";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

async function main() {
  const client = new OpenAI({ apiKey: OPENAI_API_KEY });

  const response = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: "Describe OTEL in a single sentence." }],
    max_tokens: 50,
  });

  console.log("Response:", response.choices[0]?.message?.content);
}

await main();
await provider.shutdown();
