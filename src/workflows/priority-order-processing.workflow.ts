
import { proxyActivities } from "@temporalio/workflow";

import type {
    OrderDetails,
    OrderValidationResult,
    OrderPaymentResult
} from "../activities/order-separation-processing.activities";

const PRIORITY_ORDER_QUEUE = "priority-order-processing";

const {
    validateOrder,
    verifyPriorityOrder,
    processPayment,
    generateOrderConfirmation
} = proxyActivities<{
    validateOrder: (
        order: OrderDetails
    ) => Promise<OrderValidationResult>;

    verifyPriorityOrder: (
        order: OrderDetails
    ) => Promise<string>;

    processPayment: (
        order: OrderDetails
    ) => Promise<OrderPaymentResult>;

    generateOrderConfirmation: (
        order: OrderDetails
    ) => Promise<string>;

}>({
    taskQueue: PRIORITY_ORDER_QUEUE,
    startToCloseTimeout: "1 minute",
    retry: {
        maximumAttempts: 3
    }
});

export async function priorityOrderProcessingWorkflow(
    order: OrderDetails
): Promise<string> {

    console.log("PRIORITY ORDER WORKFLOW STARTED");
    console.log("Order ID:", order.orderId);

    // Step 1: Validate the order
    const validation = await validateOrder(order);

    if (!validation.valid) {
        return `Order rejected: ${validation.message}`;
    }

    // Step 2: Verify priority order
    const verification = await verifyPriorityOrder(order);

    console.log(verification);

    // Step 3: Process payment
    const payment = await processPayment(order);

    if (!payment.successful) {
        return `Payment failed: ${payment.message}`;
    }

    // Step 4: Generate order confirmation
    const confirmation = await generateOrderConfirmation(order);

    console.log("PRIORITY ORDER WORKFLOW COMPLETED");

    return `Priority order ${order.orderId} completed successfully. Payment ID: ${payment.paymentId}. Confirmation: ${confirmation}`;
}
