
/*
=====================================================
WORKER FAILURE TEST ACTIVITY
=====================================================

Purpose:
Simulate a long-running Activity.

We will stop the Worker while this Activity
is executing and observe Temporal recovery.

This Activity does not perform real payment.
*/

export interface WorkerFailureResult {
    status: string;
    message: string;
}

export async function longRunningActivity():
    Promise<WorkerFailureResult> {

    console.log("--------------------------------");
    console.log("Long Running Activity Started");

    // Simulate a long-running business operation.
    // This delay gives us time to stop the Worker.

    await new Promise<void>((resolve) => {
        setTimeout(resolve, 30000);
    });

    console.log("Long Running Activity Completed");

    return {
        status: "SUCCESS",
        message: "Activity completed successfully"
    };
}
