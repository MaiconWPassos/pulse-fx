import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

const otlpEndpoint =
  process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://signoz-otel-collector:4318/v1/traces';

export const otelSdk = new NodeSDK({
  serviceName: 'pulse-fx-api',
  traceExporter: new OTLPTraceExporter({
    url: otlpEndpoint,
  }),
  instrumentations: [
    getNodeAutoInstrumentations({
      '@opentelemetry/instrumentation-fs': { enabled: false },
    }),
  ],
});

try {
  otelSdk.start();
  console.log(`[OpenTelemetry] Tracing initialized -> ${otlpEndpoint}`);
} catch (err: any) {
  console.warn(`[OpenTelemetry] Warning: Tracing start skipped: ${err?.message}`);
}

process.on('SIGTERM', () => {
  otelSdk
    .shutdown()
    .then(() => console.log('[OpenTelemetry] SDK terminated'))
    .catch((err) => console.error('[OpenTelemetry] Error terminating SDK', err));
});
