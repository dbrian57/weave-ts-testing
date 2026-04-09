import * as weave from 'weave'

// Initialize the client
const client = await weave.init('dans-test-team/evaluate_docs_code')

// Update the display name of a call by its ID
await client.updateCall('019b0fad-e8fe-7b76-bf19-4051ee468851', 'custom name')