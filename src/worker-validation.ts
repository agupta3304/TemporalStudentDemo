
import { Worker, NativeConnection } from "@temporalio/worker";

import {
    validateSpecialisedOrder
} from "./activities/specialised.activities";

async function runValidationWorker() {

    // Connect to existing Temporal Server.
    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    // Create a dedicated Validation Worker.
    const worker = await Worker.create({

        connection,

        namespace: "default",

        // Worker 1 polls only this Task Queue.
        taskQueue: "order-validation-queue",

        // Load the Workflow code.
        workflowsPath: require.resolve(
            "./workflows/specialised.workflow"
        ),

        // Register only the Validation Activity.
        activities: {
            validateSpecialisedOrder
        }
    });

    console.log("----------------------------------");
    console.log("WORKER 1 STARTED");
    console.log("Responsibility: ORDER VALIDATION");
    console.log("Task Queue: order-validation-queue");
    console.log("----------------------------------");

    await worker.run();

    await connection.close();
}

runValidationWorker().catch((error) => {

    console.error("Validation Worker Failed:", error);

    process.exit(1);
});
