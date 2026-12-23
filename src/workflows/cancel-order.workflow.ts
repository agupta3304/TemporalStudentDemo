
import {
    proxyActivities,
    CancellationScope,
    isCancellation
} from "@temporalio/workflow";

import type {
    CancelOrderInput
} from "../activities/cancel-order.activities";

// Register the Activities
const { validateCancelOrder, processCancelOrderPayment } =
    proxyActivities<{
        validateCancelOrder(order: CancelOrderInput): Promise<boolean>;
        processCancelOrderPayment(order: CancelOrderInput): Promise<string>;
    }>({
        startToCloseTimeout: "2 minutes",
        heartbeatTimeout: "5 seconds",
        retry: {
            maximumAttempts: 1
        }
    });

// Main Order Workflow
export async function cancelOrderWorkflow(
    order: CancelOrderInput
) {
    console.log("==================================");
    console.log("CANCELLABLE ORDER WORKFLOW STARTED");
    console.log("Order ID:", order.orderId);

    // Step 1: Validate the order
    const valid = await validateCancelOrder(order);

    if (!valid) {
        return {
            orderId: order.orderId,
            status: "REJECTED",
            message: "Order validation failed"
        };
    }

    console.log("Validation completed");
    console.log("Starting payment processing");

    try {
        // Step 2: Process payment
        const paymentId = await processCancelOrderPayment(order);

        return {
            orderId: order.orderId,
            status: "COMPLETED",
            paymentId,
            message: "Payment completed successfully"
        };

    } catch (error) {

        // Handle cancellation separately from ordinary errors
        if (isCancellation(error)) {
            console.log("Workflow cancellation received");

            // Cleanup must be allowed to finish even during cancellation
            await CancellationScope.nonCancellable(async () => {
                console.log("Performing cancellation cleanup");
                console.log("Order ID:", order.orderId);
            });

            // Re-throw so Temporal records the Workflow as CANCELLED
            throw error;
        }

        // Do not hide unexpected errors
        throw error;
    }
}
