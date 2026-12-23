
import { Worker, NativeConnection } from "@temporalio/worker";
import * as activities from "./activities/terminate-order.activities";

async function runTerminateOrderWorker() {

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    const worker = await Worker.create({
        connection,
        namespace: "default",
        taskQueue: "terminate-order-queue",
        workflowsPath: require.resolve(
            "./workflows/terminate-order.workflow"
        ),
        activities
    });

    console.log("----------------------------------");
    console.log("TERMINATE ORDER WORKER STARTED");
    console.log("Task Queue: terminate-order-queue");
    console.log("----------------------------------");

    await worker.run();

    await connection.close();
}

runTerminateOrderWorker().catch((error) => {
    console.error("Terminate Order Worker Failed:", error);
    process.exit(1);
});
