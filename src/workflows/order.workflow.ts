
/*
=====================================================
ORDER WORKFLOW
=====================================================

This Workflow coordinates two Activities:

1. validateOrder()
2. processPayment()

The Workflow decides the execution sequence.

The actual business operations are performed
by the Activities through a Temporal Worker.
*/


// Import proxyActivities from Temporal Workflow SDK.
// This allows the Workflow to call registered Activities.

import { proxyActivities } from "@temporalio/workflow";


// Import only the TypeScript interfaces.
// These are used for compile-time type checking.

import type {
    OrderInput,
    OrderValidationResult,
    PaymentResult
} from "../activities/order.activities";


// =====================================================
// CONFIGURE ACTIVITY PROXIES
// =====================================================

// Define the Activity function signatures.
// These signatures tell TypeScript what the
// Workflow can call through Temporal.

const {
    validateOrder,
    processPayment
} = proxyActivities<{

    validateOrder(
        order: OrderInput
    ): Promise<OrderValidationResult>;

    processPayment(
        order: OrderInput
    ): Promise<PaymentResult>;

}>({

    // Maximum time allowed for one Activity execution.
    startToCloseTimeout: "1 minute",

    // Retry the Activity if it fails.
    retry: {
        maximumAttempts: 3
    }

});


// =====================================================
// MAIN ORDER WORKFLOW
// =====================================================

export async function orderWorkflow(
    order: OrderInput
) {

    console.log("Order Workflow Started");

    console.log("Received Order:", order.orderId);


    // -------------------------------------------------
    // STEP 1: CALL ORDER VALIDATION ACTIVITY
    // -------------------------------------------------

    const validationResult = await validateOrder(order);


    // -------------------------------------------------
    // STEP 2: CHECK VALIDATION RESULT
    // -------------------------------------------------

    if (!validationResult.valid) {

        console.log("Order validation failed.");

        return {

            orderId: order.orderId,

            status: "REJECTED",

            message: validationResult.message

        };
    }


    // -------------------------------------------------
    // STEP 3: CALL PAYMENT ACTIVITY
    // -------------------------------------------------

    const paymentResult = await processPayment(order);


    // -------------------------------------------------
    // STEP 4: RETURN FINAL ORDER RESULT
    // -------------------------------------------------

    if (paymentResult.successful) {

        return {

            orderId: order.orderId,

            status: "COMPLETED",

            paymentId: paymentResult.paymentId,

            message: paymentResult.message

        };
    }


    // Payment was unsuccessful.

    return {

        orderId: order.orderId,

        status: "PAYMENT_FAILED",

        paymentId: paymentResult.paymentId,

        message: paymentResult.message

    };

}
