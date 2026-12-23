import { Worker, NativeConnection } from "@temporalio/worker";

import * as activities from "./activities/worker-tuning-activity.activities";

async function runWorkerTuningActivity() {

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    const worker = await Worker.create({

        connection,

        namespace: "default",

        taskQueue: "worker-tuning-activity",

        // Worker tuning: Activity concurrency
        maxConcurrentActivityTaskExecutions: 5,

        workflowsPath: require.resolve(
            "./workflows/worker-tuning-activity.workflow"
        ),

        activities: {
            validateTuningOrder: activities.validateTuningOrder,
            processTuningPayment: activities.processTuningPayment,
            generateTuningConfirmation: activities.generateTuningConfirmation
        }
    });

    console.log("WORKER TUNING - ACTIVITY CONCURRENCY");
    console.log("Task Queue: worker-tuning-activity");
    console.log("Maximum concurrent Activity Tasks: 5");

    await worker.run();
}

runWorkerTuningActivity().catch((error) => {
    console.error("Worker failed:", error);
    process.exit(1);
});