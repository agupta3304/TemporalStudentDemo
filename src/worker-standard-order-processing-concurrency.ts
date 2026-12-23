
import { Worker, NativeConnection } from "@temporalio/worker";

import * as activities from "./activities/order-separation-processing.activities";

async function runStandardOrderConcurrencyWorker() {

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    const worker = await Worker.create({
        connection,
        namespace: "default",
        taskQueue: "standard-order-processing",

        // Day 5: Activity concurrency limit
        maxConcurrentActivityTaskExecutions: 1,

        workflowsPath: require.resolve(
            "./workflows/standard-order-processing.workflow"
        ),

        activities: {
            validateOrder: activities.validateOrder,
            processPayment: activities.processPayment,
            generateOrderConfirmation: activities.generateOrderConfirmation
        }
    });

    console.log("Standard Order Concurrency Worker started");
    console.log("Task Queue: standard-order-processing");
    console.log("Maximum concurrent Activities: 1");

    await worker.run();
}

runStandardOrderConcurrencyWorker().catch((error) => {
    console.error("Worker failed:", error);
    process.exit(1);
});
