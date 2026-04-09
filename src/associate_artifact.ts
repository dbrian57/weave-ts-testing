import {init, op, withAttributes} from 'weave';

async function main() {
  await init('wandb/docs');

  const myFunction = op(async function myFunction(name: string) {
    return `Hello, ${name}!`;
  });

  // Add attributes to a specific call
  const result = await withAttributes(
    {env: 'production', user_id: '12345', artifact_id: "wandb-artifact:///wandb/docs/run-38m4t5ja-history:v0"},
    async () => myFunction('World')
  );

  console.log('Result:', result);
}

main().catch(console.error);