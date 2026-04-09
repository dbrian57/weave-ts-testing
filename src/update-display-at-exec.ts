import * as weave from 'weave';
import OpenAI from 'openai';

await weave.init('dans-test-team/update-display-at-exec');

    const openai = new OpenAI();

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
    callDisplayName: (input: string) => `Your New Display Name`
    });