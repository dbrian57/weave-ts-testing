import * as weave from 'weave';

// TypeScript approach to exploring types
async function typeScriptExploration() {
  // 1. Create an instance
  const prompt = new weave.StringPrompt({content: "Test content"});
  
  // 2. In VS Code or Cursor, you can:
  //    - Hover over 'prompt' to see its type
  //    - Type 'prompt.' and wait for autocomplete to see all available methods
  //    - Cmd/Ctrl + Click on StringPrompt to go to its definition
  
  // 3. Use TypeScript's type system to explore
  type PromptType = typeof prompt;
  type PromptMethods = keyof PromptType;
  
  // 4. Common IDE shortcuts:
  console.log(`
=== IDE Exploration Tips ===

1. Hover over variables:
   - Hover over 'prompt' to see: const prompt: StringPrompt

2. Autocomplete (type 'prompt.' and wait):
   - Shows all available methods and properties

3. Go to Definition:
   - Cmd+Click (Mac) or Ctrl+Click (Windows/Linux) on 'StringPrompt'
   - Or right-click → "Go to Definition"

4. Peek Definition:
   - Option+F12 (Mac) or Alt+F12 (Windows/Linux)
   - Shows the definition inline without navigating away

5. Show all references:
   - Right-click → "Find All References"

6. Quick Info:
   - Hover over any method to see its signature and documentation
`);
  
  // 5. Demonstrate the correct usage
  console.log('\n=== Correct StringPrompt Usage ===');
  
  // Create an instance first
  const myPrompt = new weave.StringPrompt({
    content: "You are a helpful assistant"
  });
  
  // Then call format() on the instance
  const formattedContent = myPrompt.format();
  console.log('Formatted content:', formattedContent);
  
  // You can also pass parameters to format() if the prompt has placeholders
  const templatePrompt = new weave.StringPrompt({
    content: "You are a {role} assistant specializing in {topic}"
  });
  
  // Note: Check if format accepts parameters - this is just an example
  console.log('\nTemplate prompt content:', templatePrompt.format());
}

// Also demonstrate MessagesPrompt if you need more complex prompts
async function exploreMessagesPrompt() {
  console.log('\n=== Exploring MessagesPrompt ===');
  
  // MessagesPrompt might be for chat-style prompts
  const messagesPrompt = new weave.MessagesPrompt({
    messages: [
      { role: "system", content: "You are a helpful assistant" },
      { role: "user", content: "Hello!" }
    ]
  });
  
  console.log('MessagesPrompt instance:', messagesPrompt);
  console.log('Available methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(messagesPrompt)));
}

// Run explorations
weave.init('type-exploration').then(async () => {
  await typeScriptExploration();
  await exploreMessagesPrompt();
}).catch(console.error);





