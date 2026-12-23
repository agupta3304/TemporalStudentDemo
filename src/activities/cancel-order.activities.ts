
import { Context } from "@temporalio/activity";
import { CancelledFailure } from "@temporalio/common";
import { setTimeout as delay } from "node:timers/promises";

// ==========================================
// ORDER INPUT INTERFACE
// ==========================================

export interface CancelOrderInput {
    orderId: string;
    customerId: string;
    amount: number;
    currency: string;
}

// ==========================================
// ACTIVITY 1: ORDER VALIDATION
// ==========================================

export async function validateCancelOrder(
    order: CancelOrderInput
): Promise<boolean> {

    console.log("----------------------------------");
    console.log("ORDER VALIDATION ACTIVITY");
    console.log("Order ID:", order.orderId);

    if (!order.customerId) {
        console.log("Customer ID is missing");
        return false;
    }

    if (order.amount <= 0) {
        console.log("Invalid order amount");
        return false;
    }

    if (!order.currency) {
        console.log("Currency is missing");
        return false;
    }

    console.log("Order validation successful");

    return true;
}

// ==========================================
// ACTIVITY 2: PAYMENT PROCESSING
// ==========================================

export async function processCancelOrderPayment(
    order: CancelOrderInput
): Promise<string> {

    // Get the current Activity context
    const context = Context.current();

    // Get the cancellation signal
    const signal = context.cancellationSignal;

    console.log("----------------------------------");
    console.log("PAYMENT ACTIVITY STARTED");
    console.log("Order ID:", order.orderId);
    console.log("Amount:", order.amount);
    console.log("Currency:", order.currency);

    // Simulate 15 payment processing steps
    for (let step = 1; step <= 15; step++) {

        // Send progress information to Temporal
        context.heartbeat({
            completedSteps: step,
            totalSteps: 15
        });

        console.log(
            `Payment processing step: ${step}/15`
        );

        // Wait for 2 seconds, but allow cancellation
        try {

            await delay(2000, undefined, {
                signal
            });

        } catch (error) {

            // If cancellation was requested
            if (signal.aborted) {

                console.log("----------------------------------");
                console.log("PAYMENT ACTIVITY CANCELLATION RECEIVED");
                console.log("Stopping payment processing");
                console.log("----------------------------------");

                throw new CancelledFailure(
                    "Payment Activity cancelled by customer"
                );
            }

            // Propagate other unexpected errors
            throw error;
        }
    }

    // Reached only when all 15 steps complete
    console.log("----------------------------------");
    console.log("PAYMENT PROCESSING COMPLETED");

    const paymentId = `PAY-${order.orderId}`;

    console.log("Payment ID:", paymentId);

    return paymentId;
}
