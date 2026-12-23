
import { Connection, Client } from "@temporalio/client";
import type { OrderInput } from "./activities/order.activities";

const TASK_QUEUE = "student-order-queue";

async function submitMultipleOrders() {

    // Connect to the existing Temporal Server.
    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    console.log("Connected to Temporal Server");

    const client = new Client({
        connection,
        namespace: "default"
    });

    // Three independent business orders.
    const orders: OrderInput[] = [
        {
            orderId: "ORD-5001",
            customerId: "CUST-501",
            amount: 1500,
            currency: "INR"
        },
        {
            orderId: "ORD-5002",
            customerId: "CUST-502",
            amount: 2500,
            currency: "INR"
        },
        {
            orderId: "ORD-5003",
            customerId: "CUST-503",
            amount: 3500,
            currency: "INR"
        }
    ];

    // Start all three Workflows without waiting for
    // one order to finish before submitting the next.
    const handles = await Promise.all(
        orders.map(async (order) => {

            console.log("Submitting order:", order.orderId);

            const handle = await client.workflow.start(
                "orderWorkflow",
                {
                    taskQueue: TASK_QUEUE,
                    workflowId: `order-${order.orderId}`,
                    args: [order]
                }
            );

            console.log("Workflow started:", handle.workflowId);

            return {
                orderId: order.orderId,
                handle
            };
        })
    );

    // Wait for all three Workflow results.
    const results = await Promise.all(
        handles.map(async ({ orderId, handle }) => ({
            orderId,
            result: await handle.result()
        }))
    );

    console.log("\n========== FINAL ORDER RESULTS ==========");

    for (const item of results) {
        console.log(item.orderId, item.result);
    }

    await connection.close();
}

submitMultipleOrders().catch((error) => {
    console.error("Multiple Order Client failed:", error);
    process.exit(1);
});
