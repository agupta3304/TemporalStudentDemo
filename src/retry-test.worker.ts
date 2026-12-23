
/*
=====================================================
TEMPORAL RETRY TEST WORKER
=====================================================

Responsibilities:

1. Connect to Temporal Server.
2. Load Retry Test Workflow.
3. Register Retry Test Activity.
4. Poll the Retry Task Queue.
5. Execute retry tasks.
*/

import {
    NativeConnection,
    Worker
} from "@temporalio/worker";

import {
    retryPaymentActivity
} from "./activities/retry-test.activities";


// Separate Task Queue for retry demonstration.

const TASK_QUEUE = "student-retry-queue";


async function runRetryWorker() {

    // Connect to existing Temporal Server.

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Connected to Temporal Server");

    // Create a separate Worker.

    const worker = await Worker.create({

        connection,

        taskQueue: TASK_QUEUE,

        workflowsPath: require.resolve(
            "./workflows/retry-test.workflow"
        ),

        activities: {
            retryPaymentActivity
        }
    });

    console.log("Retry Test Worker Started");

    console.log("Task Queue:", TASK_QUEUE);

    // Start polling for tasks.

    await worker.run();
}


runRetryWorker().catch((error) => {

    console.error("Retry Worker failed:", error);

    process.exit(1);

});
