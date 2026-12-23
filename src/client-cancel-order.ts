
import { Connection, Client } from "@temporalio/client";

import type {
    CancelOrderInput
} from "./activities/cancel-order.activities";

async function runCancelOrderClient() {
    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    try {
        const client = new Client({
            connection,
            namespace: "default"
        });

        const order: CancelOrderInput = {
            orderId: "ORD-CANCEL-9001",
            customerId: "CUST-501",
            amount: 75000,
            currency: "INR"
        };

        console.log("----------------------------------");
        console.log("CANCEL ORDER CLIENT");
        console.log("----------------------------------");

        console.log("Submitting Order:");
        console.log(order);

        // Start the Workflow
        const handle = await client.workflow.start(
            "cancelOrderWorkflow",
            {
                taskQueue: "cancel-order-queue",
                workflowId: `cancel-${order.orderId}`,
                args: [order]
            }
        );

        console.log("Workflow Started:", handle.workflowId);

        // Allow validation and payment processing to begin
        console.log("Waiting for payment processing...");

        await new Promise<void>((resolve) => {
            setTimeout(resolve, 8000);
        });

        // Request Workflow cancellation
        console.log("----------------------------------");
        console.log("CUSTOMER REQUESTING ORDER CANCELLATION");
        console.log("----------------------------------");

        await handle.cancel();

        console.log("Cancellation request sent to Temporal");

        // Wait for Workflow to close
        try {
            const result = await handle.result();
            console.log("Workflow Result:", result);
        } catch (error) {
            console.log("----------------------------------");
            console.log("WORKFLOW CLOSED AFTER CANCELLATION");
            console.log("----------------------------------");

            if (error instanceof Error) {
                console.log("Error Type:", error.name);
                console.log("Message:", error.message);
            } else {
                console.log(error);
            }
        }
    } finally {
        await connection.close();
    }
}

runCancelOrderClient().catch((error) => {
    console.error("Cancel Order Client Failed:", error);
    process.exit(1);
});
