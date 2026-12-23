
/*
=====================================================
TEMPORAL WORKER
=====================================================

Responsibilities:

1. Connect to Temporal Server.
2. Load the Order Workflow.
3. Register the Order Activities.
4. Poll the configured Task Queue.
5. Execute tasks received from Temporal Server.
*/


// Import NativeConnection and Worker from Temporal SDK.

import { NativeConnection, Worker } from "@temporalio/worker";


// Import all Activity functions.

import * as activities from "./activities/order.activities";


// Define the Task Queue name.
// The Client and Worker must use exactly the same name.

const TASK_QUEUE = "student-order-queue";


// Main function to start the Worker.

async function runWorker() {

    // -------------------------------------------------
    // STEP 1: CONNECT TO TEMPORAL SERVER
    // -------------------------------------------------

    const connection = await NativeConnection.connect({

        //address: "localhost:7233"
        address: process.env.TEMPORAL_ADDRESS || "127.0.0.1:7233"

    });


    console.log("Connected to Temporal Server");


    // -------------------------------------------------
    // STEP 2: CREATE TEMPORAL WORKER
    // -------------------------------------------------

    const worker = await Worker.create({

        // Use the existing Temporal connection.
        connection,

        // Register the Task Queue.
        taskQueue: TASK_QUEUE,

        // Tell Temporal where the Workflow code is.
        workflowsPath: require.resolve("./workflows/order.workflow"),

        // Register the Activity functions.
        activities

    });


    console.log("Temporal Worker Started");

    console.log("Task Queue:", TASK_QUEUE);


    // -------------------------------------------------
    // STEP 3: START POLLING FOR TASKS
    // -------------------------------------------------

    await worker.run();

}


// -----------------------------------------------------
// START THE WORKER
// -----------------------------------------------------

runWorker().catch((error) => {

    console.error("Worker failed:", error);

    process.exit(1);

});
