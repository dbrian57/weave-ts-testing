import * as weave from 'weave';

async function exploreWeaveClient() {
  // Initialize weave
  await weave.init('test-project');
  
  // Create a WeaveClient instance
  const client = new weave.WeaveClient();
  
  console.log('WeaveClient instance:', client);
  console.log('\nWeaveClient methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(client)));
  
  // Create a StringPrompt
  const prompt = new weave.StringPrompt({content: "Test prompt"});
  console.log('\nStringPrompt methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(prompt)));
  
  // Check if there's a way to save/publish through the client
  console.log('\nChecking for publish-like methods on client:');
  const clientMethods = Object.getOwnPropertyNames(Object.getPrototypeOf(client));
  clientMethods.forEach(method => {
    if (method.includes('save') || method.includes('publish') || method.includes('log')) {
      console.log(`- ${method}: ${typeof (client as any)[method]}`);
    }
  });
}

exploreWeaveClient().catch(console.error);


