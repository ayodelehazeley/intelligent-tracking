/**
 * CALL-E adapter boundary.
 *
 * Keep provider-specific SDK/API calls isolated here so the rest of the
 * application depends on a small, testable interface.
 */
export interface CalleClient {
  createOutboundCall(input: {
    to: string;
    prompt: string;
  }): Promise<{
    id: string;
    status: string;
    structuredResult?: Record<string, unknown>;
  }>;
}

export function createCalleClient(): CalleClient {
  const apiKey = process.env.CALLE_API_KEY;

  if (!apiKey) {
    throw new Error("Missing CALLE_API_KEY");
  }

  return {
    async createOutboundCall({ to, prompt }) {
      // The exact SDK method/signature is intentionally isolated here.
      // Wire this adapter to the current CALL-E SDK/API integration guide.
      const response = await fetch("https://api.heycall-e.com/v1/calls", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to, prompt }),
      });

      if (!response.ok) {
        throw new Error(`CALL-E request failed: ${response.status}`);
      }

      return (await response.json()) as {
        id: string;
        status: string;
        structuredResult?: Record<string, unknown>;
      };
    },
  };
}
