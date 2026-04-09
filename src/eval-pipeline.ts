import * as weave from 'weave';
import OpenAI from 'openai';

async function main() {
  // Initialize Weave once
  await weave.init('eval_pipeline_quickstart');

  // 1. Define Model
  // Note: weave.Model is not supported in TypeScript yet.
  // Instead, wrap your model-like function with weave.op
  const openaiClient = new OpenAI();

  const model = weave.op(async function myModel({datasetRow}) {
    const prompt = `Extract fields ("fruit": <str>, "color": <str>, "flavor": <str>) from the following text, as json: ${datasetRow.sentence}`;
    const response = await openaiClient.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' }
    });
    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('No response content from OpenAI');
    }
    return JSON.parse(content);
  });

  // 2. Create dataset
  const sentences = [
    "There are many fruits that were found on the recently discovered planet Goocrux. There are neoskizzles that grow there, which are purple and taste like candy.",
    "Pounits are a bright green color and are more savory than sweet.",
    "Finally, there are fruits called glowls, which have a very sour and bitter taste which is acidic and caustic, and a pale orange tinge to them."
  ];
  const labels = [
    { fruit: 'neoskizzles', color: 'purple', flavor: 'candy' },
    { fruit: 'pounits', color: 'bright green', flavor: 'savory' },
    { fruit: 'glowls', color: 'pale orange', flavor: 'sour and bitter' }
  ];
  const examples = sentences.map((sentence, i) => ({
    id: i.toString(),
    sentence,
    target: labels[i]
  }));

  const dataset = new weave.Dataset({
    name: 'fruits',
    rows: examples
  });
  await dataset.save();

  // 3. Define scoring function
  const fruitNameScorer = weave.op(
    function fruitNameScore({modelOutput, datasetRow}) {
      // The scorer receives modelOutput (from the model) and datasetRow (from dataset)
      const target = datasetRow.target;
      const output = modelOutput;
      
      if (!target || !output) {
        console.log('Missing data:', { target, output });
        return { correct: false };
      }
      
      return { correct: target.fruit === output.fruit };
    }
  );

  // 4. Run evaluation
  const evaluation = new weave.Evaluation({
    name: 'fruit_eval',
    dataset: dataset,
    scorers: [fruitNameScorer],
  });
  const results = await evaluation.evaluate({model});
  console.log(results);
}

// Run the main function
main().catch(console.error);