
/*
 * BACKLOG WORKER
 *
 * This Worker polls the backlog-orders Task Queue.
 *
 * Activity concurrency can be controlled using:
 *
 * ACTIVITY_CONCURRENCY=1  (initial Worker)
 * ACTIVITY_CONCURRENCY=5  (additional Worker)
 *
 * Multiple Worker processes can poll the same Task Queue.
 */

import { Worker, NativeConnection } from "@temporalio/worker";

import * as activities from "./activities/backlog-order.activities";

// Dedicated Task Queue for this practical.
const TASK_QUEUE = "backlog-orders";

// Read Activity concurrency from the environment.
// Default concurrency is 1.
const activityConcurrency = Number(
    process.env.ACTIVITY_CONCURRENCY ?? "1"
);

// Start the Worker.
async function runBacklogWorker(): Promise<void> {

    console.log("Connecting to Temporal Server...");

    // Connect to our existing Temporal Server.
    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Connected to Temporal Server.");

    console.log(`Task Queue: ${TASK_QUEUE}`);
    console.log(`Activity concurrency: ${activityConcurrency}`);

    // Create the Worker.
    const worker = await Worker.create({

        connection,

        namespace: "default",

        // This Worker polls the dedicated backlog Task Queue.
        taskQueue: TASK_QUEUE,

        // Register the Workflow implementation.
        workflowsPath: require.resolve(
            "./workflows/backlog-order.workflow"
        ),

        // Register Activity implementations.
        activities,

        // Limit the number of concurrently executing Activities.
        maxConcurrentActivityTaskExecutions: activityConcurrency
    });

    console.log("Backlog Worker started.");
    console.log("Waiting for tasks...");

    // Start polling and processing tasks.
    await worker.run();

    // Close the connection when the Worker stops.
    await connection.close();
}

// Handle Worker startup errors.
runBacklogWorker().catch((error) => {
    console.error("Backlog Worker failed:", error);
    process.exit(1);
});
