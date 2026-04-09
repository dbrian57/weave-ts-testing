import Anthropic from '@anthropic-ai/sdk';
import * as weave from 'weave';

await weave.init('dans-test-team/anthropic_project');

// Define the tool
const tools: Anthropic.Tool[] = [
    {
        name: 'get_weather',
        description: 'Get the current weather in a given location',
        input_schema: {
            type: 'object',
            properties: {
                location: {
                    type: 'string',
                    description: 'The city and state, e.g. San Francisco, CA',
                }
            },
            required: ['location'],
        },
    },
];

// Simulated tool implementation
function getWeather(location: string): string {
    return `The weather in ${location} is 72°F and sunny.`;
}

// Send the user message with tool definitions
const messages: Anthropic.MessageParam[] = [
    { role: 'user', content: "What's the weather like in San Francisco?" }
];

const response = await client.messages.create({
    model: 'claude-3-opus-20240229',
    max_tokens: 1024,
    tools: tools,
    messages: messages,
});