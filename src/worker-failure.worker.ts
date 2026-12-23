
/*
=====================================================
TEMPORAL WORKER FAILURE TEST WORKER
=====================================================

Responsibilities:

1. Connect to Temporal Server.
2. Load Worker Failure Workflow.
3. Register Long Running Activity.
4. Poll its dedicated Task Queue.
5. Execute the Activity.
*/

import {
    NativeConnection,
    Worker
} from "@temporalio/worker";

import {
    longRunningActivity
} from "./activities/worker-failure.activities";


const TASK_QUEUE = "student-worker-failure-queue";


async function runWorkerFailureTest() {

    // Connect to existing Temporal Server.

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Connected to Temporal Server");

    // Create the dedicated Worker.

    const worker = await Worker.create({

        connection,

        taskQueue: TASK_QUEUE,

        workflowsPath: require.resolve(
            "./workflows/worker-failure.workflow"
        ),

        activities: {
            longRunningActivity
        }
    });

    console.log("Worker Failure Test Worker Started");

    console.log("Task Queue:", TASK_QUEUE);

    // Start polling for tasks.

    await worker.run();
}


runWorkerFailureTest().catch((error) => {

    console.error("Worker Failure Test Worker failed:", error);

    process.exit(1);

});
