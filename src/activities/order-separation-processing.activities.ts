
export interface OrderDetails {
    orderId: string;
    customerId: string;
    amount: number;
    currency: string;
    orderType: "STANDARD" | "PRIORITY";
}

export interface OrderValidationResult {
    valid: boolean;
    message: string;
}

export interface OrderPaymentResult {
    successful: boolean;
    paymentId: string;
    message: string;
}

// ========================================
// ACTIVITY 1: ORDER VALIDATION
// ========================================

export async function validateOrder(
    order: OrderDetails
): Promise<OrderValidationResult> {

    console.log("----------------------------------");
    console.log("ACTIVITY: ORDER VALIDATION");
    console.log("Order ID:", order.orderId);
    console.log("Customer ID:", order.customerId);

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
// ========================================

export async function processPayment(
    order: OrderDetails
): Promise<OrderPaymentResult> {

    console.log("----------------------------------");
    console.log("ACTIVITY: PAYMENT PROCESSING");
    console.log("Order ID:", order.orderId);
    console.log("Amount:", order.amount);
    console.log("Order Type:", order.orderType);

    // Simulate payment gateway processing.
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


// ========================================
// ACTIVITY 3: PRIORITY ORDER VERIFICATION
// ========================================

export async function verifyPriorityOrder(
    order: OrderDetails
): Promise<string> {

    console.log("----------------------------------");
    console.log("ACTIVITY: PRIORITY ORDER VERIFICATION");
    console.log("Order ID:", order.orderId);
    console.log("Order Amount:", order.amount);

    if (order.orderType !== "PRIORITY") {
        throw new Error("Order is not a priority order");
    }

    console.log("Priority order verified");

    return "Priority order verified successfully";
}


// ========================================
// ACTIVITY 4: ORDER CONFIRMATION
// ========================================

export async function generateOrderConfirmation(
    order: OrderDetails
): Promise<string> {

    console.log("----------------------------------");
    console.log("ACTIVITY: ORDER CONFIRMATION");
    console.log("Order ID:", order.orderId);

    const confirmationNumber = `CONF-${order.orderId}`;

    console.log("Confirmation generated:", confirmationNumber);

    return confirmationNumber;
}
