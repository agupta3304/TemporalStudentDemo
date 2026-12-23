
/*
=====================================================
TEMPORAL CLIENT
=====================================================

Responsibilities:

1. Connect to Temporal Server.
2. Prepare customer order data.
3. Start the Order Workflow.
4. Wait for Workflow completion.
5. Display the final result.
*/


// Import Connection and Client from Temporal SDK.

import { Connection, Client } from "@temporalio/client";


// Import the OrderInput interface for type checking.

import type { OrderInput } from "./activities/order.activities";


// Define the same Task Queue used by the Worker.

const TASK_QUEUE = "student-order-queue";


// Main Client function.

async function runClient() {

    // -------------------------------------------------
    // STEP 1: CONNECT TO TEMPORAL SERVER
    // -------------------------------------------------

    const connection = await Connection.connect({

        address: "127.0.0.1:7233"

    });

    console.log("Client connected to Temporal Server");


    // -------------------------------------------------
    // STEP 2: CREATE TEMPORAL CLIENT
    // -------------------------------------------------

    const client = new Client({

        connection

    });


    // -------------------------------------------------
    // STEP 3: PREPARE ORDER DATA
    // -------------------------------------------------

    const order: OrderInput = {

        orderId: "ORD-1001",

        customerId: "CUST-501",

        amount: 2500,

        currency: "INR"

    };


    console.log("Submitting Order:", order);


    // -------------------------------------------------
    // STEP 4: START ORDER WORKFLOW
    // -------------------------------------------------

    const handle = await client.workflow.start(
        "orderWorkflow",
        {

            // Use the same Task Queue as the Worker.
            taskQueue: TASK_QUEUE,

            // Give this Workflow execution a unique ID.
            workflowId: `order-${order.orderId}`,

            // Pass order data to the Workflow.
            args: [order]

        }
    );


    console.log("Workflow Started");

    console.log("Workflow ID:", handle.workflowId);


    // -------------------------------------------------
    // STEP 5: WAIT FOR WORKFLOW RESULT
    // -------------------------------------------------

    const result = await handle.result();


    // -------------------------------------------------
    // STEP 6: DISPLAY FINAL RESULT
    // -------------------------------------------------

    console.log("Final Order Result:");

    console.log(result);


    // -------------------------------------------------
    // STEP 7: CLOSE CONNECTION
    // -------------------------------------------------

    await connection.close();

}


// -----------------------------------------------------
// EXECUTE CLIENT
// -----------------------------------------------------

runClient().catch((error) => {

    console.error("Client failed:", error);

    process.exit(1);

});
