import * as weave from 'weave';

// ❌ WRONG - This is what you wrote:
// const systemPrompt = new weave.StringPrompt.format();
// This tries to call format() on the constructor itself

// ✅ CORRECT - Create instance first, then call format():
const systemPrompt = new weave.StringPrompt({content: "You speak like a pirate"});
const formattedContent = systemPrompt.format();

console.log('=== StringPrompt Usage Examples ===\n');

// Example 1: Basic usage
console.log('1. Basic Usage:');
const prompt1 = new weave.StringPrompt({content: "You are a helpful assistant"});
console.log('   Instance:', prompt1);
console.log('   Formatted:', prompt1.format());

// Example 2: The StringPrompt has these available:
console.log('\n2. Available Properties & Methods:');
console.log('   Properties:');
console.log('     - content:', prompt1.content);
console.log('     - _baseParameters:', (prompt1 as any)._baseParameters);
console.log('   Methods:');
console.log('     - format():', typeof prompt1.format);

// Example 3: Your corrected code
console.log('\n3. Your Code (Corrected):');
async function main() {
  await weave.init('prompt-examples');
  
  // Create the prompt instance
  const systemPrompt = new weave.StringPrompt({content: "You speak like a pirate"});
  
  // Use it in your OpenAI call
  console.log('   System prompt content:', systemPrompt.format());
  
  // In your OpenAI messages:
  // messages: [
  //   {
  //     role: "system",
  //     content: systemPrompt.format()  // ← Call format() here
  //   },
  //   ...
  // ]
}

main().catch(console.error);





