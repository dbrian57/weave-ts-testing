import * as weave from 'weave';

async function exploreStringPrompt() {
  console.log('=== Exploring weave.StringPrompt ===\n');
  
  // 1. Check the StringPrompt constructor/class itself
  console.log('1. StringPrompt Class:');
  console.log('   Type:', typeof weave.StringPrompt);
  console.log('   Constructor name:', weave.StringPrompt.name);
  console.log('   Static properties:', Object.getOwnPropertyNames(weave.StringPrompt));
  
  // 2. Create an instance to see instance methods
  const promptInstance = new weave.StringPrompt({content: "You are a pirate"});
  
  console.log('\n2. StringPrompt Instance:');
  console.log('   Instance:', promptInstance);
  console.log('   Instance type:', typeof promptInstance);
  
  // 3. Get all properties and methods of the instance
  console.log('\n3. Instance Properties (own):');
  console.log('  ', Object.getOwnPropertyNames(promptInstance));
  
  console.log('\n4. Instance Methods (from prototype):');
  const proto = Object.getPrototypeOf(promptInstance);
  console.log('  ', Object.getOwnPropertyNames(proto));
  
  // 5. Check what each method does
  console.log('\n5. Method Details:');
  Object.getOwnPropertyNames(proto).forEach(method => {
    const value = (promptInstance as any)[method];
    console.log(`   - ${method}: ${typeof value}`);
  });
  
  // 6. Test the format method
  console.log('\n6. Testing format() method:');
  try {
    const formatted = promptInstance.format();
    console.log('   format() returned:', formatted);
    console.log('   Return type:', typeof formatted);
  } catch (error) {
    console.log('   Error calling format():', error);
  }
  
  // 7. Explore the content property
  console.log('\n7. Exploring properties:');
  console.log('   content:', (promptInstance as any).content);
  
  // 8. Check if there are any hidden properties
  console.log('\n8. All enumerable properties:');
  for (const key in promptInstance) {
    console.log(`   - ${key}:`, (promptInstance as any)[key]);
  }
  
  // 9. Using console.dir for deep inspection
  console.log('\n9. Deep inspection with console.dir:');
  console.dir(promptInstance, { 
    showHidden: true, 
    depth: 3,
    colors: true 
  });
}

// Initialize and run
weave.init('explore-stringprompt').then(() => {
  exploreStringPrompt();
}).catch(console.error);





