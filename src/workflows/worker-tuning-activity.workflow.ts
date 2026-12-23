import { proxyActivities } from "@temporalio/workflow";

import type * as activities from "../activities/worker-tuning-activity.activities";

const {
    validateTuningOrder,
    processTuningPayment,
    generateTuningConfirmation
} = proxyActivities<typeof activities>({
    taskQueue: "worker-tuning-activity",
    startToCloseTimeout: "1 minute",
    retry: {
        maximumAttempts: 3
    }
});

export async function workerTuningActivityWorkflow(
    order: activities.TuningOrder
) {

    console.log("WORKER TUNING WORKFLOW STARTED");
    console.log("Order ID:", order.orderId);

    // Step 1: Validate order
    const validation = await validateTuningOrder(order);

    if (!validation.valid) {
        throw new Error(validation.message);
    }

    // Step 2: Process payment
    const payment = await processTuningPayment(order);

    if (!payment.successful) {
        throw new Error(payment.message);
    }

    // Step 3: Generate confirmation
    const confirmation = await generateTuningConfirmation(order);

    console.log("ORDER COMPLETED:", order.orderId);

    return {
        orderId: order.orderId,
        paymentId: payment.paymentId,
        confirmationId: confirmation
    };
}