
/*
=====================================================
RETRY TEST WORKFLOW
=====================================================

Purpose:
Demonstrate automatic Activity retries.

The Workflow calls retryPaymentActivity().

If the Activity fails, Temporal automatically
retries it according to the configured policy.
*/

import { proxyActivities } from "@temporalio/workflow";

import type {
    RetryTestResult
} from "../activities/retry-test.activities";


// Configure the Activity proxy.

const {
    retryPaymentActivity
} = proxyActivities<{

    retryPaymentActivity():
        Promise<RetryTestResult>;

}>({

    // Maximum time allowed for one Activity attempt.
    startToCloseTimeout: "1 minute",

    // Activity retry configuration.
    retry: {

        // Total attempts, including the first attempt.
        maximumAttempts: 3,

        // Wait 1 second before the first retry.
        initialInterval: "1 second",

        // Keep the retry interval constant.
        backoffCoefficient: 1
    }
});


// Main Retry Test Workflow.

export async function retryTestWorkflow() {

    // Call the Activity.
    // Temporal manages retries automatically.

    const result = await retryPaymentActivity();

    // Return the successful Activity result.

    return {
        workflowStatus: "COMPLETED",
        paymentResult: result
    };
}
