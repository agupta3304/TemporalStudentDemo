
/*
=====================================================
RETRY TEST ACTIVITY
=====================================================

Purpose:
Demonstrate Temporal Activity retries.

Expected behaviour:
Attempt 1 -> Failure
Attempt 2 -> Failure
Attempt 3 -> Success

This is a simulation. No real payment is performed.
*/

export interface RetryTestResult {
    status: string;
    attempts: number;
    message: string;
}

// Keep track of attempts for this demonstration.

let attemptCounter = 0;


// Activity that deliberately fails twice.

export async function retryPaymentActivity():
    Promise<RetryTestResult> {

    attemptCounter++;

    console.log("--------------------------------");
    console.log("Payment Activity Executing");
    console.log("Attempt Number:", attemptCounter);

    // Deliberately fail the first two attempts.

    if (attemptCounter < 3) {

        console.log("Simulated payment service failure");

        throw new Error(
            `Temporary payment failure on attempt ${attemptCounter}`
        );
    }

    // Third attempt succeeds.

    console.log("Payment successful on third attempt");

    return {
        status: "SUCCESS",
        attempts: attemptCounter,
        message: "Payment completed after retries"
    };
}
