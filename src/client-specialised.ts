
import { Connection, Client } from "@temporalio/client";

import type {
    SpecialisedOrder
} from "./activities/specialised.activities";

async function runClient() {

    // Connect to Temporal Server.
    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    const client = new Client({
        connection,
        namespace: "default"
    });

    console.log("----------------------------------");
    console.log("SPECIALISED ORDER CLIENT");
    console.log("----------------------------------");

    // Prepare order information.
    const order: SpecialisedOrder = {
        orderId: "ORD-8001",
        customerId: "CUST-501",
        amount: 75000,
        currency: "INR"
    };

    console.log("Submitting Order:");
    console.log(order);

    // Start the Order Workflow.
    const handle = await client.workflow.start(
        "specialisedOrderWorkflow",
        {
            taskQueue: "student-specialised-queue",
            workflowId: `specialised-${order.orderId}`,
            args: [order]
        }
    );

    console.log("Workflow Started:", handle.workflowId);

    // Wait for the final Workflow result.
    const result = await handle.result();

    console.log("----------------------------------");
    console.log("FINAL ORDER RESULT");
    console.log("----------------------------------");

    console.log(result);

    await connection.close();
}

runClient().catch((error) => {

    console.error("Specialised Client Failed:", error);

    process.exit(1);
});
