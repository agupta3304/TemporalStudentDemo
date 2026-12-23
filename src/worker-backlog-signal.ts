
import { Worker } from "@temporalio/worker";
import * as activities from "./activities/backlog-order-signal.activities";
import path from "node:path";

async function run(): Promise<void> {

    const worker = await Worker.create({

        // Connect to Temporal Server.
        connection: await (async () => {
            const { NativeConnection } = await import("@temporalio/worker");
            return NativeConnection.connect({
                address: "127.0.0.1:7233"
            });
        })(),

        namespace: "default",

        // Use the existing backlog Task Queue.
        taskQueue: "backlog-orders-signal",

        // Register the new Signal-enabled Workflow.
        workflowsPath: path.resolve(
            __dirname,
            "workflows/backlog-order-signal.workflow.js"
        ),

        // Register the new cancellation-aware Activity.
        activities,

        // Process one Activity at a time for this demonstration.
        maxConcurrentActivityTaskExecutions: 1
    });

    console.log("Signal-enabled Backlog Worker started.");
    console.log("Task Queue: backlog-orders");

    await worker.run();
}

run().catch((error) => {
    console.error("Signal Worker failed:", error);
    process.exit(1);
});
