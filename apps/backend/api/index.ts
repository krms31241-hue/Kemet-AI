import { bootstrapModelRuntime } from "../src/orchestrator/models/runtime-bootstrap.js";
import app from "../src/server.js";

// The serverless entrypoint never runs src/index.ts, so the model runtime
// must be bootstrapped here as well. It is idempotent and safe to re-run
// on warm invocations.
bootstrapModelRuntime();

export default app;
