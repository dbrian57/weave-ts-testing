import weave, { Dataset } from 'weave';

await weave.init('dans-test-team/eval-logger-link');

// Method 1: Using weave.ref() with the full URI
// The URI format is: weave:///{entity}/{project}/object/{objectId}:{digest}
// You can get this from the Weave UI or from the saved ref
async function getDatasetByRef() {
  console.log('Method 1: Getting dataset by ref...');
  
  // This is the ref from when you save a dataset - you'd store this somewhere
  const datasetRef = weave.ref('weave:///dans-test-team/eval-logger-link/object/my_ts_eval_dataset:latest');
  const dataset = await datasetRef.get();
  
  console.log('Dataset name:', dataset.name);
  console.log('Number of rows:', dataset.rows.length);
  
  return dataset;
}

// Method 2: Query for datasets by name using the Weave client
async function getDatasetByName(name: string) {
  console.log(`Method 2: Getting dataset by name: ${name}...`);
  
  // Get the weave client
  const client = weave.client;
  
  // Query for objects of type 'Dataset' with the given name
  const objects = await client.objects({
    filter: {
      base_object_class: 'Dataset',
      name: name
    }
  });
  
  if (objects.length === 0) {
    throw new Error(`No dataset found with name: ${name}`);
  }
  
  // Get the latest version (objects are sorted by creation time)
  const latestDataset = objects[0];
  console.log('Found dataset:', latestDataset.name);
  console.log('Version:', latestDataset.version);
  
  // Get the actual dataset object
  const ref = weave.ref(latestDataset.uri);
  const dataset = await ref.get();
  
  return dataset;
}

// Method 3: Using a convenience function to get the latest version
async function getLatestDataset(name: string) {
  console.log(`Method 3: Getting latest version of dataset: ${name}...`);
  
  // Construct the ref with :latest suffix
  const ref = weave.ref(`weave:///dans-test-team/eval-logger-link/object/${name}:latest`);
  
  try {
    const dataset = await ref.get();
    console.log('Dataset retrieved successfully');
    console.log('Number of rows:', (dataset.rows as any)._rows?.length || 0);
    
    // Print the rows
    const rows = (dataset.rows as any)._rows || [];
    rows.forEach((row: any, index: number) => {
      console.log(`Row ${index + 1}: ${row.question} -> ${row.expected}`);
    });
    
    return dataset;
  } catch (error) {
    console.error('Error getting dataset:', error);
    throw error;
  }
}

// Example usage
console.log('=== Retrieving Published Datasets ===\n');

try {
  // Try different methods
  const dataset1 = await getLatestDataset('my_ts_eval_dataset-2');
  
  console.log('\n--- Using retrieved dataset in evaluation ---');
  // You can now use this dataset in an evaluation just like before
  console.log('Dataset ready for evaluation:', dataset1.name);
  
} catch (error) {
  console.error('Error:', error);
}

// If you know the exact version/digest, you can also use:
// const ref = weave.ref('weave:///dans-test-team/eval-logger-link/object/my_ts_eval_dataset-2:EUYewPpP0nsrXdsgfombxCTgfaoo7MnP5yYnPUfoTyw');