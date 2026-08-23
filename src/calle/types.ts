export interface CallRequest {
  to: string;
  purpose?: string;
}

export interface CallResult {
  callId: string;
  status: string;
  to: string;
  structuredResult: Record<string, unknown>;
}
