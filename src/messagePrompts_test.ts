import * as weave from 'weave';
import OpenAI from 'openai';

async function main() {
  // weave.init returns a client instance
  const weaveClient = await weave.init('wandb/prompt-examples');

  const systemPrompt = new weave.MessagesPrompt({
    messages: [{role: 'system', content: 'You talk like a pirate'},
               {role: 'user', content: 'What is the capital of France?'}],
  });
  
  // Use the client returned from init
  await weaveClient.publish(systemPrompt, 'test-prompt');

  // Wrap OpenAI client to track calls in Weave
  const client = weave.wrapOpenAI(new OpenAI());

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: systemPrompt.messages,
  });
  console.log(response.choices[0].message.content);
  
  console.log('\n✅ Successfully logged to Weave! Check your dashboard at https://wandb.ai');
}

main();