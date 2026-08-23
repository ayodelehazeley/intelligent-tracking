# CALL-E — Milestone 1

This milestone proves the minimum CALL-E integration path:

```text
TypeScript → CALL-E SDK/API → one outbound call → structured result
```

## Configuration

Set the CALL-E credentials required by the current CALL-E SDK/integration guide in `.env.local`.

Required application input:

- `to`: E.164 phone number supplied explicitly by the caller
- `purpose`: short description of the task the agent should perform

## Safety

The proof endpoint does not contain a hard-coded recipient and does not make calls on startup. A call only occurs after an explicit API request with a destination number.

## Next step

After the basic call path is verified, add result persistence, webhook handling, retries, and the fleet-specific agent workflow.
