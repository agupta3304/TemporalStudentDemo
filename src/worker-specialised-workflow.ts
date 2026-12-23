
import { Worker, NativeConnection } from "@temporalio/worker";

async function runWorkflowWorker() {

    // Connect to the existing Temporal Server.
    const connection = await NativeConnection.connect({
        address: "127.0.0.1:7233"
    });

    // Create a Worker dedicated to Workflow execution.
    const worker = await Worker.create({

        connection,

        namespace: "default",

        // This queue receives Workflow Tasks.
        taskQueue: "student-specialised-queue",

        // Load the Order Workflow definition.
        workflowsPath: require.resolve(
            "./workflows/specialised.workflow"
        )
    });

    console.log("----------------------------------");
    console.log("WORKFLOW WORKER STARTED");
    console.log("Task Queue: student-specialised-queue");
    console.log("Responsibility: Execute Order Workflow");
    console.log("----------------------------------");

    await worker.run();

    await connection.close();
}

runWorkflowWorker().catch((error) => {

    console.error("Workflow Worker Failed:", error);

    process.exit(1);
});
