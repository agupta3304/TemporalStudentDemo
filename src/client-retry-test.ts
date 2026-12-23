
/*
=====================================================
TEMPORAL RETRY TEST CLIENT
=====================================================

Responsibilities:

1. Connect to Temporal Server.
2. Start Retry Test Workflow.
3. Wait for Workflow completion.
4. Display the final result.
*/

import {
    Connection,
    Client
} from "@temporalio/client";


// Must match the Retry Test Worker Task Queue.

const TASK_QUEUE = "student-retry-queue";


async function runRetryClient() {

    // Connect to Temporal Server.

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Retry Test Client connected");

    const client = new Client({
        connection
    });


    // Start Retry Test Workflow.

    const handle = await client.workflow.start(
        "retryTestWorkflow",
        {
            taskQueue: TASK_QUEUE,

            workflowId: "retry-test-ORD-2001",

            args: []
        }
    );

    console.log("Retry Workflow Started");

    console.log("Workflow ID:", handle.workflowId);


    // Wait for Workflow completion.

    const result = await handle.result();

    console.log("Final Retry Test Result:");

    console.log(result);


    // Close connection.

    await connection.close();
}


runRetryClient().catch((error) => {

    console.error("Retry Client failed:", error);

    process.exit(1);

});
