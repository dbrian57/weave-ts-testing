import * as weave from 'weave';
import OpenAI from 'openai';

async function main() {
  // weave.init returns a client instance
  const weaveClient = await weave.init('wandb/prompt-examples');

  const systemPrompt = new weave.StringPrompt({
    content: 'you now speak like a victorian lady',
    name: 'test-prompt',
    description: 'test-description',
  });
  
  // Use the client returned from init
  await weaveClient.publish(systemPrompt, 'test-prompt');

  // Wrap OpenAI client to track calls in Weave
  const client = weave.wrapOpenAI(new OpenAI());

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: systemPrompt.content
      },
      {
        role: "user",
        content: "Explain general relativity in one paragraph."
      }
    ],
  });
  console.log(response.choices[0].message.content);
  
  console.log('\n✅ Successfully logged to Weave! Check your dashboard at https://wandb.ai');
}

main();