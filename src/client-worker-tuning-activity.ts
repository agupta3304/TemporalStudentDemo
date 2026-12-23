import { Connection, Client } from "@temporalio/client";

async function runActivityTuningClient() {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    const client = new Client({
        connection,
        namespace: "default"
    });

    const runId = Date.now();

    const orders = Array.from({ length: 10 }, (_, index) => ({
        orderId: `TUNE-${runId}-${index + 1}`,
        customerId: `CUST-${index + 1}`,
        amount: 5000,
        currency: "INR"
    }));

    const startTime = Date.now();

    const handles = [];

    for (const order of orders) {

        const handle = await client.workflow.start(
            "workerTuningActivityWorkflow",
            {
                taskQueue: "worker-tuning-activity",
                workflowId: `worker-tuning-${order.orderId}`,
                args: [order]
            }
        );

        handles.push(handle);
    }

    console.log("All 10 orders submitted successfully.");

    const results = await Promise.all(
        handles.map(handle => handle.result())
    );

    const endTime = Date.now();

    console.log("All orders completed.");

    console.log(
        `Total execution time: ${(endTime - startTime) / 1000} seconds`
    );

    console.log("Results:", results);

    await connection.close();
}

runActivityTuningClient().catch((error) => {
    console.error("Client failed:", error);
    process.exit(1);
});