
import { proxyActivities } from "@temporalio/workflow";

// Register the payment Activity
const { processTerminateOrderPayment } = proxyActivities<{
    processTerminateOrderPayment(): Promise<string>;
}>({
    startToCloseTimeout: "2 minutes",
    heartbeatTimeout: "5 seconds",
    retry: {
        maximumAttempts: 1
    }
});

// ==========================================
// TERMINATION DEMO WORKFLOW
// ==========================================

export async function terminateOrderWorkflow() {

    console.log("==================================");
    console.log("TERMINATION DEMO WORKFLOW STARTED");
    console.log("Starting payment processing");
    console.log("==================================");

    // Start the long-running Activity
    const result = await processTerminateOrderPayment();

    // Reached only if the Activity completes normally
    return {
        workflowStatus: "COMPLETED",
        paymentResult: result
    };
}
