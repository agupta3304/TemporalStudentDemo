
import { Connection, Client } from "@temporalio/client";
import { backlogOrderSignalWorkflow } from "./workflows/backlog-order-signal.workflow";

const TASK_QUEUE = "backlog-orders-signal";
const TOTAL_ORDERS = 10;
async function submitOrders(): Promise<void> {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    const client = new Client({
        connection,
        namespace: "default"
    });

    const batchId = Date.now();

    console.log(`Submitting ${TOTAL_ORDERS} Signal-enabled orders...`);

    for (let i = 1; i <= TOTAL_ORDERS; i++) {

        const orderId = `SIGNAL-${batchId}-${i}`;

        const handle = await client.workflow.start(
            backlogOrderSignalWorkflow,
            {
                taskQueue: TASK_QUEUE,
                workflowId: `workflow-${orderId}`,
                args: [orderId]
            }
        );

        console.log(`Submitted: ${orderId}`);
        console.log(`Workflow ID: ${handle.workflowId}`);
    }

    console.log("All Signal-enabled orders submitted.");

    await connection.close();
}

submitOrders().catch((error) => {
    console.error("Client failed:", error);
    process.exit(1);
});
