
import { Worker, NativeConnection } from "@temporalio/worker";

import * as activities from "./activities/cancel-order.activities";

async function runCancelOrderWorker() {
    // Connect to our existing Temporal Server
    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    // Create Worker
    const worker = await Worker.create({
        connection,
        namespace: "default",
        taskQueue: "cancel-order-queue",
        workflowsPath: require.resolve("./workflows/cancel-order.workflow"),
        activities
    });

    console.log("----------------------------------");
    console.log("CANCEL ORDER WORKER STARTED");
    console.log("Task Queue: cancel-order-queue");
    console.log("----------------------------------");

    await worker.run();

    await connection.close();
}

runCancelOrderWorker().catch((error) => {
    console.error("Cancel Order Worker Failed:", error);
    process.exit(1);
});
