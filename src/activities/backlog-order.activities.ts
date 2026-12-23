
/*
 * BACKLOG ORDER ACTIVITY
 *
 * This Activity simulates processing an e-commerce order.
 *
 * We deliberately introduce a 15-second delay.
 * This makes the Activity Task Queue backlog visible
 * when multiple orders are submitted.
 */

// Activity function to process one order.
export async function processBacklogOrder(
    orderId: string
): Promise<string> {

    // Record when the Activity starts.
    const startTime = new Date();

    console.log("--------------------------------");
    console.log(`Starting order: ${orderId}`);
    console.log(`Start time: ${startTime.toLocaleTimeString()}`);

    // Simulate a slow business operation.
    // In a real application, this could be a payment API,
    // an external service, or a database operation.
    await new Promise<void>((resolve) => {
        setTimeout(resolve, 30000);
    });

    // Record when the Activity finishes.
    const endTime = new Date();

    console.log(`Completed order: ${orderId}`);
    console.log(`End time: ${endTime.toLocaleTimeString()}`);
    console.log("--------------------------------");

    // Return the result to the Workflow.
    return `Order ${orderId} processed successfully`;
}
