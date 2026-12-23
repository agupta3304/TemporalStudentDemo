
import { Connection, Client } from "@temporalio/client";
import type { OrderInput } from "./activities/order.activities";

const TASK_QUEUE = "student-order-queue";

async function runDuplicateTest() {

    // Connect to Temporal Server
    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Connected to Temporal Server");

    const client = new Client({ connection });

    // Use the SAME Workflow ID that already exists
    const order: OrderInput = {
        orderId: "ORD-1001",
        customerId: "CUST-501",
        amount: 2500,
        currency: "INR"
    };

    console.log("Submitting Order:", order);

    try {

        const handle = await client.workflow.start(
            "orderWorkflow",
            {
                taskQueue: TASK_QUEUE,
                workflowId: `order-${order.orderId}`,
                args: [order],

                // Reject reuse of a completed Workflow ID
                workflowIdReusePolicy: "REJECT_DUPLICATE"
            }
        );

        console.log("Workflow Started");
        console.log("Workflow ID:", handle.workflowId);

        const result = await handle.result();

        console.log("Final Order Result:");
        console.log(result);

    } catch (error) {

        console.log("--------------------------------");
        console.log("DUPLICATE WORKFLOW REQUEST REJECTED");
        console.log("Error Message:");

        if (error instanceof Error) {
            console.log(error.message);
        } else {
            console.log(error);
        }
    }

    await connection.close();
}

runDuplicateTest().catch((error) => {
    console.error("Client failed:", error);
    process.exit(1);
});
