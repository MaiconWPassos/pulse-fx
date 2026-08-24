import { describe, it, expect, vi } from 'vitest';
import { initWebTelemetry } from '../src/infrastructure/telemetry/tracer';

describe('OpenTelemetry Web Tracer (Infrastructure Layer)', () => {
  it('should initialize web telemetry without error in browser environment', () => {
    expect(() => initWebTelemetry()).not.toThrow();
  });

  it('should handle undefined window gracefully in SSR/Node', () => {
    const originalWindow = global.window;
    // @ts-ignore
    delete global.window;

    expect(() => initWebTelemetry()).not.toThrow();

    global.window = originalWindow;
  });
});
