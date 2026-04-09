import * as weave from 'weave';

// Define a simple operation
const myOperation = weave.op(async function calculatePirateTreasure(gold: number, silver: number) {
  console.log(`Calculating treasure value: ${gold} gold + ${silver} silver`);
  const total = gold * 100 + silver * 10;
  return {
    gold,
    silver,
    totalValue: total,
    message: `Arrr! Ye have ${total} doubloons worth of treasure!`
  };
}, { name: 'calculate-pirate-treasure' });

async function testWeaveLogging() {
  // Initialize Weave
  await weave.init('test-weave-logging');
  
  console.log('🏴‍☠️ Testing Weave logging...\n');
  
  // Call the tracked operation
  const result = await myOperation(5, 20);
  console.log('Result:', result);
  
  // Create and save a prompt
  const client = new weave.WeaveClient();
  const prompt = new weave.StringPrompt({
    content: "You are a helpful pirate assistant. Always speak in pirate dialect."
  });
  
  await client.publish(prompt, 'test-pirate-prompt');
  console.log('\n✅ Prompt published to Weave');
  
  console.log('\n📊 Check your Weave dashboard at https://wandb.ai to see:');
  console.log('   - The calculate-pirate-treasure operation');
  console.log('   - The published prompt');
}

// Run the test
testWeaveLogging().catch(error => {
  console.error('Error:', error);
  console.log('\n⚠️  Make sure you have logged in to W&B:');
  console.log('   Run: npx wandb login');
  console.log('   Or set WANDB_API_KEY environment variable');
});



