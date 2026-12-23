
/*
=====================================================
TEMPORAL FAILURE TEST CLIENT
=====================================================

Purpose:
Test invalid customer orders without modifying
our original client.ts.

Test cases:
1. Invalid order amount
2. Missing customer ID
3. Missing currency
*/

import { Connection, Client } from "@temporalio/client";

import type {
    OrderInput
} from "./activities/order.activities";

const TASK_QUEUE = "student-order-queue";

async function runFailureTest() {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Connected to Temporal Server");

    const client = new Client({
        connection
    });

    // TEST 1: Invalid order amount

    const order: OrderInput = {
        orderId: "ORD-1002",
        customerId: "CUST-501",
        amount: -2500,
        currency: "INR"
    };

    console.log("Submitting Invalid Order:", order);

    const handle = await client.workflow.start(
        "orderWorkflow",
        {
            taskQueue: TASK_QUEUE,
            workflowId: `order-${order.orderId}`,
            args: [order]
        }
    );

    console.log("Workflow Started:", handle.workflowId);

    const result = await handle.result();

    console.log("Failure Test Result:");
    console.log(result);

    await connection.close();
}

runFailureTest().catch((error) => {
    console.error("Failure Test Client failed:", error);
    process.exit(1);
});
