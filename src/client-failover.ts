
import { Connection, Client } from "@temporalio/client";

async function runClient() {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    const client = new Client({
        connection,
        namespace: "default"
    });

    console.log("Failover Client Connected");

    const handle = await client.workflow.start(
        "failoverWorkflow",
        {
            taskQueue: "student-failover-queue",
            workflowId: "failover-ORD-6002",
            args: []
        }
    );

    console.log("Workflow Started:", handle.workflowId);

    const result = await handle.result();

    console.log("Final Workflow Result:");
    console.log(result);

    await connection.close();
}

runClient().catch((error) => {
    console.error("Failover Client failed:", error);
    process.exit(1);
});
