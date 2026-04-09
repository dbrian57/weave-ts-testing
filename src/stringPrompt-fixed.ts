import * as weave from 'weave';
import OpenAI from 'openai';

async function main() {
  // Initialize weave with your project name
  await weave.init('prompt-examples');

  // Create a StringPrompt using weave
  const systemPrompt = new weave.StringPrompt({content: "You are a pirate"});
  
  // Note: The publish method might be on the WeaveClient or the prompt object itself
  // Let's log the prompt to see what methods are available
  console.log('StringPrompt instance:', systemPrompt);
  console.log('Available methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(systemPrompt)));
  
  // If you need to save/publish the prompt, you might need to:
  // 1. Use WeaveClient instance
  // 2. Or the prompt might auto-save when used in a traced operation
  
  // For now, let's continue with the OpenAI part
  const client = new OpenAI({
    // Make sure to set your API key
    apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here'
  });

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: systemPrompt.format()
        },
        {
          role: "user",
          content: "Explain general relativity in one paragraph."
        }
      ],
    });

    console.log('\nResponse:', response.choices[0]?.message?.content);
  } catch (error) {
    console.error('Error calling OpenAI:', error);
    console.log('\nNote: Make sure to set your OPENAI_API_KEY environment variable');
  }
}

main().catch(console.error);


