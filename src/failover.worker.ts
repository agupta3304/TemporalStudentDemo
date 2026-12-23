
import { Worker, NativeConnection } from "@temporalio/worker";
import * as activities from "./activities/failover.activities";

async function runWorker() {

    const workerId = process.env.WORKER_ID || "UNKNOWN";

    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    const worker = await Worker.create({
        connection,
        namespace: "default",
        taskQueue: "student-failover-queue",
        workflowsPath: require.resolve("./workflows/failover.workflow"),
        activities,
        identity: workerId
    });

    console.log("----------------------------------");
    console.log("Failover Worker Started");
    console.log("Worker Identity:", workerId);
    console.log("Task Queue: student-failover-queue");

    await worker.run();

    await connection.close();
}

runWorker().catch((error) => {
    console.error("Worker failed:", error);
    process.exit(1);
});
