import * as weave from 'weave';
import OpenAI from 'openai';

async function main() {
  // weave.init returns a client instance
  const weaveClient = await weave.init('wandb/prompt-examples');

  // highlight-next-line
  const prompt = new weave.StringPrompt({
    content: 'Solve the equation {equation}',
  });
  
  // Use the client returned from init
  await weaveClient.publish(prompt, 'calculator_prompt');

  // Wrap OpenAI client to track calls in Weave
  const client = weave.wrapOpenAI(new OpenAI());

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        // highlight-next-line
        content: prompt.format({ equation: "1 + 1 = ?" })
      }
    ],
  });
}

main();