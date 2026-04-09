// Test file to explore the weave API
import * as weave from 'weave';

console.log('Weave exports:', Object.keys(weave));

// Check if specific functions exist
console.log('\nChecking for common methods:');
console.log('- weave.init:', typeof weave.init);
console.log('- weave.publish:', typeof weave.publish);
console.log('- weave.StringPrompt:', typeof weave.StringPrompt);

// Log the entire weave object for inspection
console.log('\nFull weave object:');
console.dir(weave, { depth: 2 });


