// IMPORTANT: Import OpenAI FIRST so instrumentation can patch it
import OpenAI from "openai";
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";
import { BatchSpanProcessor, ConsoleSpanExporter } from "@opentelemetry/sdk-trace-base";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";
import { OpenAIInstrumentation, isPatched } from "@arizeai/openinference-instrumentation-openai";
import { trace } from "@opentelemetry/api";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const WANDB_BASE_URL = "https://trace.wandb.ai";
const PROJECT_ID = "dans-test-team/otel-test-python";

const OTEL_EXPORTER_OTLP_ENDPOINT = `${WANDB_BASE_URL}/otel/v1/traces`;

// Create an API key at https://wandb.ai/settings
const WANDB_API_KEY = process.env.WANDB_API_KEY!;
const AUTH = Buffer.from(`api:${WANDB_API_KEY}`).toString("base64");

const OTEL_EXPORTER_OTLP_HEADERS = {
  Authorization: `Basic ${AUTH}`,
  project_id: PROJECT_ID,
};

// Configure the OTLP exporter
const exporter = new OTLPTraceExporter({
  url: OTEL_EXPORTER_OTLP_ENDPOINT,
  headers: OTEL_EXPORTER_OTLP_HEADERS,
});

const provider = new NodeTracerProvider({
  spanProcessors: [
    new BatchSpanProcessor(exporter),
    new BatchSpanProcessor(new ConsoleSpanExporter()),
  ],
});

provider.register();

// Register the OpenAI instrumentation with the tracer provider
const openAIInstrumentation = new OpenAIInstrumentation();
openAIInstrumentation.setTracerProvider(provider);

// Manually instrument OpenAI since we're using ESM
openAIInstrumentation.manuallyInstrument(OpenAI);

console.log("Instrumentation registered. Is patched?", isPatched());

async function main() {
  console.log("OpenAI is patched?", isPatched());
  
  // Create a manual span to verify pipeline works
  const tracer = trace.getTracer("test-tracer");
  const manualSpan = tracer.startSpan("manual-test-span");
  manualSpan.setAttribute("test", "manual span works");
  manualSpan.end();
  console.log("Manual span created");
  
  const client = new OpenAI({ apiKey: OPENAI_API_KEY });
  
  // Using non-streaming first to test instrumentation
  console.log("Making OpenAI API call...");
  const response = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: "Describe OTEL in a single sentence." }],
    max_tokens: 50,
  });

  console.log("Response:", response.choices[0]?.message?.content);
  console.log("Waiting for spans to flush...");
}

await main();

// Give spans time to flush
console.log("Waiting 2 seconds for spans to flush...");
await new Promise(resolve => setTimeout(resolve, 2000));

await provider.shutdown(); // flush all pending spans before exit
console.log("Shutdown complete");