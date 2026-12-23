
import { Client, Connection } from "@temporalio/client";

import type { OrderDetails } from "./activities/order-separation-processing.activities";

async function submitOrders() {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    const client = new Client({
        connection,
        namespace: "default"
    });
    const runId = Date.now();
    const orders = Array.from({ length: 1000 }, (_, index) => ({
        orderId: `NSTD-LOAD-${runId}-${index + 1}`,
        customerId: `CUST-${index + 1}`,
        amount: 5000,
        currency: "INR",
        orderType: "STANDARD" as const
    }));
    // const orders = [
    //     {
    //         orderId: "STD-3001",
    //         customerId: "CUST-301",
    //         amount: 5000,
    //         currency: "INR",
    //         orderType: "STANDARD" as const
    //     },
    //     {
    //         orderId: "STD-3002",
    //         customerId: "CUST-302",
    //         amount: 7500,
    //         currency: "INR",
    //         orderType: "STANDARD" as const
    //     }
    // ];
    // const orders: OrderDetails[] = [
    //     {
    //         orderId: "STD-1001",
    //         customerId: "CUST-101",
    //         amount: 5000,
    //         currency: "INR",
    //         orderType: "STANDARD"
    //     },
    //     {
    //         orderId: "PRI-2001",
    //         customerId: "CUST-201",
    //         amount: 15000,
    //         currency: "INR",
    //         orderType: "PRIORITY"
    //     },
    //     {
    //         orderId: "STD-1002",
    //         customerId: "CUST-102",
    //         amount: 7500,
    //         currency: "INR",
    //         orderType: "STANDARD"
    //     },
    //     {
    //         orderId: "PRI-2002",
    //         customerId: "CUST-202",
    //         amount: 25000,
    //         currency: "INR",
    //         orderType: "PRIORITY"
    //     }
    // // ];
    const startTime = Date.now();
    const workflowHandles = [];

    for (const order of orders) {

        if (order.amount >= 10000) {

            console.log(
                `Routing ${order.orderId} to PRIORITY processing`
            );

            const handle = await client.workflow.start(
                "priorityOrderProcessingWorkflow",
                {
                    taskQueue: "priority-order-processing",
                    workflowId: `order-${order.orderId}`,
                    args: [order]
                }
            );

            workflowHandles.push(handle);

        } else {

            console.log(
                `Routing ${order.orderId} to STANDARD processing`
            );

            const handle = await client.workflow.start(
                "standardOrderProcessingWorkflow",
                {
                    taskQueue: "standard-order-processing",
                    workflowId: `order-${order.orderId}`,
                    args: [order]
                }
            );

            workflowHandles.push(handle);
        }
    }

    console.log("\nAll orders submitted successfully.");

    // Wait for all Workflows to complete
    const results = await Promise.all(
        workflowHandles.map(handle => handle.result())
    );
    const endTime = Date.now();

    console.log(
        `Total execution time: ${(endTime - startTime) / 1000} seconds`
    );
    console.log("\n========== ORDER RESULTS ==========");

    results.forEach((result, index) => {
        console.log(`${index + 1}. ${result}`);
    });

    await connection.close();
}

submitOrders().catch((error) => {
    console.error("Order submission failed:", error);
    process.exit(1);
});
