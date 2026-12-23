
import { Connection, Client } from "@temporalio/client";
import { cancelBacklogOrderSignal } from "./workflows/backlog-order-signal.workflow";

async function cancelOrder(workflowId: string): Promise<void> {

    const connection = await Connection.connect({
        address: "127.0.0.1:7233"
    });

    const client = new Client({
        connection,
        namespace: "default"
    });

    const handle = client.workflow.getHandle(workflowId);

    console.log(`Sending cancellation Signal to ${workflowId}...`);

    await handle.signal(cancelBacklogOrderSignal);

    console.log("Cancellation Signal sent successfully.");

    await connection.close();
}

const workflowId = process.argv[2];

if (!workflowId) {
    console.error(
        "Usage: node client-cancel-backlog.js <workflowId>"
    );
    process.exit(1);
}

cancelOrder(workflowId).catch((error) => {
    console.error("Cancellation failed:", error);
    process.exit(1);
});
