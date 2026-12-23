
// =====================================================
// ORDER DATA STRUCTURES
// =====================================================

// Represents the data received when a customer
// submits a new order.

export interface OrderInput {

    orderId: string;
    customerId: string;
    amount: number;
    currency: string;
}


// Represents the result returned after order validation.

export interface OrderValidationResult {

    orderId: string;
    valid: boolean;
    message: string;
}


// =====================================================
// ACTIVITY 1: VALIDATE CUSTOMER ORDER
// =====================================================

export async function validateOrder(
    order: OrderInput
): Promise<OrderValidationResult> {

    console.log("Starting order validation...");

    console.log("Order ID:", order.orderId);

    // Check whether order amount is valid.
    if (order.amount <= 0) {

        return {
            orderId: order.orderId,
            valid: false,
            message: "Invalid order amount"
        };
    }

    // Check whether customer ID is provided.
    if (!order.customerId) {

        return {
            orderId: order.orderId,
            valid: false,
            message: "Customer ID is missing"
        };
    }

    // Check whether currency is provided.
    if (!order.currency) {

        return {
            orderId: order.orderId,
            valid: false,
            message: "Currency is missing"
        };
    }

    // All validation checks passed.
    console.log("Order validation successful.");

    return {
        orderId: order.orderId,
        valid: true,
        message: "Order validated successfully"
    };
}
// Represents the result returned after payment processing.

export interface PaymentResult {

    orderId: string;

    paymentId: string;

    successful: boolean;

    message: string;
}

// =====================================================
// ACTIVITY 2: PROCESS CUSTOMER PAYMENT
// =====================================================

export async function processPayment(
    order: OrderInput
): Promise<PaymentResult> {

    // Display the payment operation in the worker terminal.
    console.log("Starting payment processing...");

    console.log("Order ID:", order.orderId);

    console.log("Payment Amount:", order.amount);

    console.log("Currency:", order.currency);


    // Generate a simple demonstration payment reference.
    // This is not a real payment gateway transaction.

    const paymentId = `PAY-${order.orderId}`;


    // Simulate a successful payment response.
    console.log("Payment successful.");

    return {

        orderId: order.orderId,

        paymentId: paymentId,

        successful: true,

        message: "Payment processed successfully"

    };
}
