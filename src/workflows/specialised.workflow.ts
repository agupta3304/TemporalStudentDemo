
import { proxyActivities } from "@temporalio/workflow";

import type {
    SpecialisedOrder,
    ValidationResult,
    PaymentResult
} from "../activities/specialised.activities";

// ========================================
// ACTIVITY PROXY 1
// Routes to Worker 1
// ========================================

const validationActivities = proxyActivities<{
    validateSpecialisedOrder(
        order: SpecialisedOrder
    ): Promise<ValidationResult>;

}>({
    taskQueue: "order-validation-queue",
    startToCloseTimeout: "1 minute",
    retry: {
        maximumAttempts: 3
    }
});


// ========================================
// ACTIVITY PROXY 2
// Routes to Worker 2
// ========================================

const paymentActivities = proxyActivities<{
    processSpecialisedPayment(
        order: SpecialisedOrder
    ): Promise<PaymentResult>;

}>({
    taskQueue: "payment-processing-queue",
    startToCloseTimeout: "1 minute",
    retry: {
        maximumAttempts: 3
    }
});


// ========================================
// MAIN ORDER WORKFLOW
// ========================================

export async function specialisedOrderWorkflow(
    order: SpecialisedOrder
) {

    console.log("================================");
    console.log("SPECIALISED ORDER WORKFLOW");
    console.log("Order ID:", order.orderId);

    // STEP 1: Send order to Worker 1.
    console.log("Sending order for validation");

    const validation =
        await validationActivities.validateSpecialisedOrder(order);

    // STEP 2: Stop if validation fails.
    if (!validation.valid) {

        return {
            orderId: order.orderId,
            status: "REJECTED",
            message: validation.message
        };
    }

    // STEP 3: Send order to Worker 2.
    console.log("Validation successful");
    console.log("Sending order for payment");

    const payment =
        await paymentActivities.processSpecialisedPayment(order);

    // STEP 4: Return final result.
    if (payment.successful) {

        return {
            orderId: order.orderId,
            status: "COMPLETED",
            paymentId: payment.paymentId,
            message: payment.message
        };
    }

    return {
        orderId: order.orderId,
        status: "PAYMENT_FAILED",
        message: payment.message
    };
}
