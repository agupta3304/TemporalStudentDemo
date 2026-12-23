
import { Worker, NativeConnection } from "@temporalio/worker";

import * as activities from "./activities/order-separation-processing.activities";

async function runStandardOrderWorker() {

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    const worker = await Worker.create({
        connection,
        namespace: "default",

        taskQueue: "standard-order-processing",

        workflowsPath: require.resolve(
            "./workflows/standard-order-processing.workflow"
        ),

        activities: {
            validateOrder: activities.validateOrder,
            processPayment: activities.processPayment,
            generateOrderConfirmation: activities.generateOrderConfirmation
        }
    });

    console.log("Standard Order Worker started");
    console.log("Listening on: standard-order-processing");

    await worker.run();
}

runStandardOrderWorker().catch((error) => {
    console.error("Standard Order Worker failed:", error);
    process.exit(1);
});
