
/*
 * BACKLOG CLIENT
 *
 * This client submits multiple Order Workflows.
 *
 * It starts 20 Workflows without waiting for their
 * Activities to complete.
 *
 * This creates demand on the backlog-orders Task Queue.
 */

import { Connection, Client } from "@temporalio/client";

import { backlogOrderWorkflow } from "./workflows/backlog-order.workflow";

// Dedicated Task Queue.
const TASK_QUEUE = "backlog-orders";

// Number of orders to submit.
const TOTAL_ORDERS = 1000;

async function submitBacklogOrders(): Promise<void> {

    console.log("Connecting to Temporal Server...");

    // Connect to Temporal Server.
    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    // Create the Temporal Client.
    const client = new Client({
        connection,
        namespace: "default"
    });

    console.log("Connected successfully.");

    console.log(`Submitting ${TOTAL_ORDERS} orders...`);

    // Unique identifier for this batch.
    const batchId = Date.now();

    // Submit all orders.
    for (let i = 1; i <= TOTAL_ORDERS; i++) {

        // Generate a unique Order ID.
        const orderId = `BACKLOG-${batchId}-${i}`;

        // Start the Workflow without waiting for completion.
        const handle = await client.workflow.start(
            backlogOrderWorkflow,
            {
                taskQueue: TASK_QUEUE,

                // Every Workflow must have a unique Workflow ID.
                workflowId: `workflow-${orderId}`,

                // Pass the order ID to the Workflow.
                args: [orderId]
            }
        );

        console.log(
            `Submitted order ${i}: ${orderId}`
        );

        console.log(
            `Workflow ID: ${handle.workflowId}`
        );
    }

    console.log("--------------------------------");
    console.log("All orders submitted.");
    console.log(`Total orders: ${TOTAL_ORDERS}`);
    console.log(`Task Queue: ${TASK_QUEUE}`);
    console.log("--------------------------------");

    // Close the client connection.
    await connection.close();
}

// Execute the client.
submitBacklogOrders().catch((error) => {
    console.error("Client failed:", error);
    process.exit(1);
});
