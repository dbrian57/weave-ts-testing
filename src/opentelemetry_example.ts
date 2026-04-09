import OpenAI from "openai";
import { trace } from "@opentelemetry/api";
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";
import { BatchSpanProcessor, ConsoleSpanExporter } from "@opentelemetry/sdk-trace-base";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const WANDB_BASE_URL = "https://trace.wandb.ai";
const PROJECT_ID = "dans-test-team/otel-test-python";

const OTEL_EXPORTER_OTLP_ENDPOINT = `${WANDB_BASE_URL}/otel/v1/traces`;

// Create an API key at https://wandb.ai/settings
const WANDB_API_KEY = process.env.WANDB_API_KEY;
const AUTH = Buffer.from(`api:${WANDB_API_KEY}`).toString("base64");

const OTEL_EXPORTER_OTLP_HEADERS = {
  Authorization: `Basic ${AUTH}`,
  project_id: PROJECT_ID,
};

const provider = new NodeTracerProvider();

// Configure the OTLP exporter
const exporter = new OTLPTraceExporter({
  url: OTEL_EXPORTER_OTLP_ENDPOINT,
  headers: OTEL_EXPORTER_OTLP_HEADERS,
});

// Add the exporter to the tracer provider
provider.addSpanProcessor(new BatchSpanProcessor(exporter));

// Optionally, print the spans to the console.
provider.addSpanProcessor(new BatchSpanProcessor(new ConsoleSpanExporter()));

provider.register();

// Creates a tracer from the global tracer provider
const tracer = trace.getTracer("my-app");

async function myFunction() {
  const span = tracer.startSpan("outer_span");

  try {
    const client = new OpenAI({ apiKey: OPENAI_API_KEY });
    const inputMessages = [
      { role: "user" as const, content: "Describe OTEL in a single sentence." },
    ];

    // This will only appear in the side panel
    span.setAttribute("input.value", JSON.stringify(inputMessages));
    // This follows conventions and will appear in the dashboard
    span.setAttribute("gen_ai.system", "openai");

    const stream = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: inputMessages,
      max_tokens: 20,
      stream: true,
    });

    let output = "";
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        output += content;
      }
    }

    // This will only appear in the side panel
    span.setAttribute("output.value", JSON.stringify({ content: output }));
  } finally {
    span.end();
  }
}

myFunction();