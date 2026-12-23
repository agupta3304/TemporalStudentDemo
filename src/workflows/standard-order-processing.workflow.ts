
import { proxyActivities } from "@temporalio/workflow";

import type {
    OrderDetails,
    OrderValidationResult,
    OrderPaymentResult
} from "../activities/order-separation-processing.activities";

const STANDARD_ORDER_QUEUE = "standard-order-processing";

const {
    validateOrder,
    processPayment,
    generateOrderConfirmation
} = proxyActivities<{
    validateOrder: (
        order: OrderDetails
    ) => Promise<OrderValidationResult>;

    processPayment: (
        order: OrderDetails
    ) => Promise<OrderPaymentResult>;

    generateOrderConfirmation: (
        order: OrderDetails
    ) => Promise<string>;

}>({
    taskQueue: STANDARD_ORDER_QUEUE,
    startToCloseTimeout: "1 minute",
    retry: {
        maximumAttempts: 3
    }
});

export async function standardOrderProcessingWorkflow(
    order: OrderDetails
): Promise<string> {

    console.log("STANDARD ORDER WORKFLOW STARTED");
    console.log("Order ID:", order.orderId);

    // Step 1: Validate the order
    const validation = await validateOrder(order);

    if (!validation.valid) {
        return `Order rejected: ${validation.message}`;
    }

    // Step 2: Process payment
    const payment = await processPayment(order);

    if (!payment.successful) {
        return `Payment failed: ${payment.message}`;
    }

    // Step 3: Generate order confirmation
    const confirmation = await generateOrderConfirmation(order);

    console.log("STANDARD ORDER WORKFLOW COMPLETED");

    return `Order ${order.orderId} completed successfully. Payment ID: ${payment.paymentId}. Confirmation: ${confirmation}`;
}
