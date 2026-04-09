// Imports the Weave library
import * as weave from 'weave';
import OpenAI from 'openai';
import { writeFile } from 'fs/promises';
import { join } from 'path';

const openai = new OpenAI();

// Weave automatically tracks the inputs, outputs and code of this function  
async function extractDinos(input: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content: `In JSON format extract a list of 'dinosaurs', with their 'name', their 'common_name', and whether its 'diet' is a herbivore or carnivore: ${input}`,
      },
    ],
  });
  return response.choices[0].message.content;
}
const extractDinosOp = weave.op(extractDinos, {
  callDisplayName: () => `Dinosaurs Test 3`
});

async function main() {

  // Initializes Weave, and sets the team and project to log data to
  await weave.init('dans-test-team/traces-quickstart');

  // Use invoke() to get both the result and the Call object
  const [_result, call] = await extractDinosOp.invoke(
    'I watched as a Tyrannosaurus rex (T. rex) chased after a Triceratops (Trike), both carnivore and herbivore locked in an ancient dance. Meanwhile, a gentle giant Brachiosaurus (Brachi) calmly munched on treetops, blissfully unaware of the chaos below.'
  );
  
  // Write the Call object to a JSON file
  const callJson = JSON.stringify(call, null, 2);
  const outputPath = join(process.cwd(), 'call-output.json');
  await writeFile(outputPath, callJson, 'utf-8');
  
  console.log(`Call object JSON written to: ${outputPath}`);
  console.log(`Call ID: ${call.id}`);
  console.log(`Display Name: ${call.display_name}`);
}

main();