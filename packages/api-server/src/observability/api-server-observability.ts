export type GatewayRequestObservationOutcome = 'success' | 'error' | 'session_expired';

export interface GatewayRequestCompletedObservation {
  readonly name: 'gateway.request.completed';
  readonly outcome: GatewayRequestObservationOutcome;
  readonly status: number;
  readonly durationMs: number;
}

export type GatewayUpstreamObservationOutcome =
  'response' | 'invalid_response' | 'timeout' | 'aborted' | 'unavailable';

export interface GatewayUpstreamCompletedObservation {
  readonly name: 'gateway.upstream.completed';
  readonly outcome: GatewayUpstreamObservationOutcome;
  readonly status?: number;
  readonly durationMs: number;
  readonly replayed: boolean;
}

export type RefreshObservationOutcome = 'success' | 'terminal_failure' | 'transient_failure';

export interface RefreshCompletedObservation {
  readonly name: 'refresh.completed';
  readonly outcome: RefreshObservationOutcome;
  readonly durationMs: number;
}

export type RefreshWaitObservationOutcome =
  'not_active' | 'session_updated' | 'session_expired' | 'failed';

export interface RefreshWaitCompletedObservation {
  readonly name: 'refresh.wait.completed';
  readonly outcome: RefreshWaitObservationOutcome;
  readonly durationMs: number;
}

/**
 * Deliberately excludes token, credential, subject, session identifier, route,
 * path, request body, response body, and raw error fields.
 */
export type ApiServerObservation =
  | GatewayRequestCompletedObservation
  | GatewayUpstreamCompletedObservation
  | RefreshCompletedObservation
  | RefreshWaitCompletedObservation;

export type ApiServerObservationListener = (
  observation: Readonly<ApiServerObservation>,
) => void | Promise<void>;

/** Observation failures are isolated from authentication and gateway behavior. */
export function emitApiServerObservation(
  listener: ApiServerObservationListener | undefined,
  observation: ApiServerObservation,
): void {
  if (listener === undefined) {
    return;
  }

  try {
    void Promise.resolve(listener(Object.freeze({ ...observation }))).catch(() => undefined);
  } catch {
    // Metrics and tracing adapters must never affect authentication or requests.
  }
}
