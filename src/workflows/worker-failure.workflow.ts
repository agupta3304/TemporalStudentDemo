
/*
=====================================================
WORKER FAILURE TEST WORKFLOW
=====================================================

Purpose:
Demonstrate what happens when a Worker
stops while an Activity is executing.

The Workflow calls a long-running Activity.

Temporal manages the Activity timeout and retry.
*/

import { proxyActivities } from "@temporalio/workflow";

import type {
    WorkerFailureResult
} from "../activities/worker-failure.activities";


// Configure the Activity proxy.

const {
    longRunningActivity
} = proxyActivities<{

    longRunningActivity():
        Promise<WorkerFailureResult>;

}>({

    // Allow 45 seconds for each Activity attempt.
    startToCloseTimeout: "45 seconds",

    // Allow up to 3 total attempts.
    retry: {
        maximumAttempts: 3,
        initialInterval: "5 seconds",
        backoffCoefficient: 1
    }
});


// Main Worker Failure Test Workflow.

export async function workerFailureWorkflow() {

    console.log("Worker Failure Test Workflow Started");

    // Execute the long-running Activity.

    const result = await longRunningActivity();

    // Return the Activity result.

    return {
        workflowStatus: "COMPLETED",
        activityResult: result
    };
}
