
import { Connection, Client } from "@temporalio/client";

async function runTerminateOrderClient() {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    try {
        const client = new Client({
            connection,
            namespace: "default"
        });

        console.log("----------------------------------");
        console.log("TERMINATION DEMO CLIENT");
        console.log("----------------------------------");

        // Start the Workflow
        const handle = await client.workflow.start(
            "terminateOrderWorkflow",
            {
                taskQueue: "terminate-order-queue",
                workflowId: "terminate-ORD-9001",
                args: []
            }
        );

        console.log("Workflow Started:", handle.workflowId);

        // Allow the Activity to run for 8 seconds
        console.log("Waiting for payment processing...");

        await new Promise<void>((resolve) => {
            setTimeout(resolve, 8000);
        });

        // Administrator forcefully terminates the Workflow
        console.log("----------------------------------");
        console.log("ADMIN REQUESTING WORKFLOW TERMINATION");
        console.log("----------------------------------");

        await handle.terminate(
            "Administrator terminated the order"
        );

        console.log("Termination request sent to Temporal");

        // A terminated Workflow cannot return its normal result
        try {
            const result = await handle.result();
            console.log("Workflow Result:", result);

        } catch (error) {
            console.log("----------------------------------");
            console.log("WORKFLOW CLOSED AFTER TERMINATION");
            console.log("----------------------------------");

            if (error instanceof Error) {
                console.log("Error Type:", error.name);
                console.log("Message:", error.message);
            } else {
                console.log(error);
            }
        }

    } finally {
        await connection.close();
    }
}

runTerminateOrderClient().catch((error) => {
    console.error("Terminate Order Client Failed:", error);
    process.exit(1);
});
