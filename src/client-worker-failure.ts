
/*
=====================================================
TEMPORAL WORKER FAILURE TEST CLIENT
=====================================================

Responsibilities:

1. Connect to Temporal Server.
2. Start Worker Failure Workflow.
3. Wait for Workflow completion.
4. Display the final result.
*/

import {
    Connection,
    Client
} from "@temporalio/client";


const TASK_QUEUE = "student-worker-failure-queue";


async function runWorkerFailureClient() {

    // Connect to Temporal Server.

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Worker Failure Test Client Connected");

    const client = new Client({
        connection
    });


    // Start the Workflow.

    const handle = await client.workflow.start(
        "workerFailureWorkflow",
        {
            taskQueue: TASK_QUEUE,

            workflowId: "worker-failure-ORD-3001",

            args: []
        }
    );

    console.log("Worker Failure Workflow Started");

    console.log("Workflow ID:", handle.workflowId);


    // Wait for Workflow completion.

    const result = await handle.result();

    console.log("Final Workflow Result:");

    console.log(result);


    // Close the Client connection.

    await connection.close();
}


runWorkerFailureClient().catch((error) => {

    console.error("Worker Failure Client failed:", error);

    process.exit(1);

});
