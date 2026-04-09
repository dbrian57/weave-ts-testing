import weave, {EvaluationLogger, Dataset} from 'weave';

await weave.init('dans-test-team/eval-logger-link');

// Publish the dataset (only needs to happen once)
const dataset = new Dataset({
  name: 'my_eval_dataset_4',
  rows: [
    {question: 'What is 1+1?', expected: '2'},
    {question: 'What is 2+2?', expected: '4'},
    {question: 'What is 3+3?', expected: '6'},
  ],
});
const datasetRef = await dataset.save();

// Retrieve the published dataset
const published = await datasetRef.get();