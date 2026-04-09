import * as weave from 'weave'

// Initialize the client
const client = await weave.init('dans-test-team/traces-quickstart')

// Get a specific call by its ID
const call = await client.getCall('call-uuid-here')

// Set the display name of the call
await call.setDisplayName('display on execution')