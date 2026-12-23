
import { Context } from "@temporalio/activity";
import { CancelledFailure } from "@temporalio/common";
import { setTimeout as delay } from "node:timers/promises";

// ==========================================
// ACTIVITY: SIMULATED PAYMENT PROCESSING
// ==========================================

export async function processTerminateOrderPayment(): Promise<string> {

    const context = Context.current();
    const signal = context.cancellationSignal;

    console.log("----------------------------------");
    console.log("TERMINATION DEMO: PAYMENT STARTED");

    // Simulate 15 payment-processing steps
    for (let step = 1; step <= 15; step++) {

        // Send heartbeat to Temporal
        context.heartbeat({
            completedSteps: step,
            totalSteps: 15
        });

        console.log(`Payment Processing Step: ${step}/15`);

        try {
            // Wait for 2 seconds
            // The wait can be interrupted by Activity cancellation
            await delay(2000, undefined, { signal });

        } catch (error) {

            if (signal.aborted) {
                console.log("----------------------------------");
                console.log("ACTIVITY RECEIVED CANCELLATION");
                console.log("Stopping simulated payment work");
                console.log("----------------------------------");

                throw new CancelledFailure(
                    "Payment Activity stopped after Workflow termination"
                );
            }

            throw error;
        }
    }

    console.log("Payment Processing Completed");

    return "PAYMENT-COMPLETED";
}
