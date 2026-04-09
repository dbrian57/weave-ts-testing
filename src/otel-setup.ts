// This file sets up OTEL instrumentation BEFORE any other imports
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";
import { BatchSpanProcessor, ConsoleSpanExporter } from "@opentelemetry/sdk-trace-base";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";
import { OpenAIInstrumentation } from "@arizeai/openinference-instrumentation-openai";
import { registerInstrumentations } from "@opentelemetry/instrumentation";

const WANDB_BASE_URL = "https://trace.wandb.ai";
const PROJECT_ID = "dans-test-team/otel-test-python";

const OTEL_EXPORTER_OTLP_ENDPOINT = `${WANDB_BASE_URL}/otel/v1/traces`;

const WANDB_API_KEY = process.env.WANDB_API_KEY!;
const AUTH = Buffer.from(`api:${WANDB_API_KEY}`).toString("base64");

const OTEL_EXPORTER_OTLP_HEADERS = {
  Authorization: `Basic ${AUTH}`,
  project_id: PROJECT_ID,
};

const exporter = new OTLPTraceExporter({
  url: OTEL_EXPORTER_OTLP_ENDPOINT,
  headers: OTEL_EXPORTER_OTLP_HEADERS,
});

export const provider = new NodeTracerProvider({
  spanProcessors: [
    new BatchSpanProcessor(exporter),
    new BatchSpanProcessor(new ConsoleSpanExporter()),
  ],
});

provider.register();

registerInstrumentations({
  tracerProvider: provider,
  instrumentations: [new OpenAIInstrumentation()],
});

console.log("OTEL instrumentation registered");
