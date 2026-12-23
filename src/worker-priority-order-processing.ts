
import { Worker, NativeConnection } from "@temporalio/worker";

import * as activities from "./activities/order-separation-processing.activities";

async function runPriorityOrderWorker() {

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    const worker = await Worker.create({
        connection,
        namespace: "default",

        taskQueue: "priority-order-processing",

        workflowsPath: require.resolve(
            "./workflows/priority-order-processing.workflow"
        ),

        activities: {
            validateOrder: activities.validateOrder,
            verifyPriorityOrder: activities.verifyPriorityOrder,
            processPayment: activities.processPayment,
            generateOrderConfirmation: activities.generateOrderConfirmation
        }
    });

    console.log("Priority Order Worker started");
    console.log("Listening on: priority-order-processing");

    await worker.run();
}

runPriorityOrderWorker().catch((error) => {
    console.error("Priority Order Worker failed:", error);
    process.exit(1);
});
