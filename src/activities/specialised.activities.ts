
export interface SpecialisedOrder {
    orderId: string;
    customerId: string;
    amount: number;
    currency: string;
}

export interface ValidationResult {
    valid: boolean;
    message: string;
}

export interface PaymentResult {
    successful: boolean;
    paymentId: string;
    message: string;
}

// ========================================
// ACTIVITY 1: ORDER VALIDATION
// Executed by Worker 1
// ========================================

export async function validateSpecialisedOrder(
    order: SpecialisedOrder
): Promise<ValidationResult> {

    console.log("----------------------------------");
    console.log("WORKER 1: ORDER VALIDATION");
    console.log("Order ID:", order.orderId);

    if (!order.customerId) {
        return {
            valid: false,
            message: "Customer ID is missing"
        };
    }

    if (order.amount <= 0) {
        return {
            valid: false,
            message: "Invalid order amount"
        };
    }

    if (!order.currency) {
        return {
            valid: false,
            message: "Currency is missing"
        };
    }

    console.log("Order validation successful");

    return {
        valid: true,
        message: "Order is valid"
    };
}


// ========================================
// ACTIVITY 2: PAYMENT PROCESSING
// Executed by Worker 2
// ========================================

export async function processSpecialisedPayment(
    order: SpecialisedOrder
): Promise<PaymentResult> {

    console.log("----------------------------------");
    console.log("WORKER 2: PAYMENT PROCESSING");
    console.log("Order ID:", order.orderId);
    console.log("Amount:", order.amount);
    console.log("Currency:", order.currency);

    // Simulate payment processing.
    await new Promise<void>((resolve) => {
        setTimeout(resolve, 3000);
    });

    const paymentId = `PAY-${order.orderId}`;

    console.log("Payment successful");
    console.log("Payment ID:", paymentId);

    return {
        successful: true,
        paymentId,
        message: "Payment processed successfully"
    };
}
