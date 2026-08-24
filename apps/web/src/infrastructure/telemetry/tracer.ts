import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { FetchInstrumentation } from '@opentelemetry/instrumentation-fetch';
import { registerInstrumentations } from '@opentelemetry/instrumentation';

export function initWebTelemetry() {
  if (typeof window === 'undefined') return;

  try {
    const provider = new WebTracerProvider();

    const exporter = new OTLPTraceExporter({
      url: 'http://localhost:4318/v1/traces',
    });

    (provider as any).addSpanProcessor(new SimpleSpanProcessor(exporter as any));
    provider.register();

    registerInstrumentations({
      instrumentations: [
        new FetchInstrumentation({
          propagateTraceHeaderCorsUrls: [/.*/],
        }),
      ],
    });

    console.log('[OpenTelemetry Web] Initialized tracer successfully');
  } catch (err: any) {
    console.debug('[OpenTelemetry Web] Telemetry notice:', err?.message);
  }
}
