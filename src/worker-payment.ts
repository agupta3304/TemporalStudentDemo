
import { Worker, NativeConnection } from "@temporalio/worker";

import {
    processSpecialisedPayment
} from "./activities/specialised.activities";

async function runPaymentWorker() {

    // Connect to existing Temporal Server.
    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    // Create a dedicated Payment Worker.
    const worker = await Worker.create({

        connection,

        namespace: "default",

        // Worker 2 polls only this Task Queue.
        taskQueue: "payment-processing-queue",

        // Load the Workflow code.
        workflowsPath: require.resolve(
            "./workflows/specialised.workflow"
        ),

        // Register only the Payment Activity.
        activities: {
            processSpecialisedPayment
        }
    });

    console.log("----------------------------------");
    console.log("WORKER 2 STARTED");
    console.log("Responsibility: PAYMENT PROCESSING");
    console.log("Task Queue: payment-processing-queue");
    console.log("----------------------------------");

    await worker.run();

    await connection.close();
}

runPaymentWorker().catch((error) => {

    console.error("Payment Worker Failed:", error);

    process.exit(1);
});
