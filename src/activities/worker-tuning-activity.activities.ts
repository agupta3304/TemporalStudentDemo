export interface TuningOrder {
    orderId: string;
    customerId: string;
    amount: number;
    currency: string;
}

export async function validateTuningOrder(order: TuningOrder) {

    console.log("----------------------------------");
    console.log("ACTIVITY: ORDER VALIDATION");
    console.log("Order ID:", order.orderId);

    if (!order.customerId || order.amount <= 0 || !order.currency) {
        return {
            valid: false,
            message: "Order validation failed"
        };
    }

    console.log("Order validation successful");

    return {
        valid: true,
        message: "Order validated successfully"
    };
}

export async function processTuningPayment(order: TuningOrder) {

    console.log("----------------------------------");
    console.log("ACTIVITY: PAYMENT PROCESSING");
    console.log("Order ID:", order.orderId);

    await new Promise(resolve => setTimeout(resolve, 3000));

    const paymentId = `PAY-${order.orderId}`;

    console.log("Payment successful:", paymentId);

    return {
        successful: true,
        paymentId,
        message: "Payment completed"
    };
}

export async function generateTuningConfirmation(order: TuningOrder) {

    console.log("----------------------------------");
    console.log("ACTIVITY: ORDER CONFIRMATION");
    console.log("Order ID:", order.orderId);

    const confirmationId = `CONF-${order.orderId}`;

    console.log("Confirmation generated:", confirmationId);

    return confirmationId;
}