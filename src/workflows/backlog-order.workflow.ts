
/*
 * BACKLOG ORDER WORKFLOW
 *
 * This Workflow coordinates the processing of an order.
 *
 * It schedules the Activity on the backlog-orders
 * Task Queue through the Worker polling that queue.
 */

import { proxyActivities } from "@temporalio/workflow";

// Import Activity definitions as types only.
// Actual Activity implementation runs inside the Worker.
import type * as activities from "../activities/backlog-order.activities";

// Configure Activity execution options.
const {
    processBacklogOrder
} = proxyActivities<typeof activities>({

    // Maximum time allowed for one Activity attempt.
    startToCloseTimeout: "2 minutes",

    // Avoid repeated attempts during this demonstration.
    // We want to observe the backlog without retry noise.
    retry: {
        maximumAttempts: 1
    }
});

// Main Workflow function.
export async function backlogOrderWorkflow(
    orderId: string
): Promise<string> {

    console.log(`Workflow started for ${orderId}`);

    // Schedule the Activity and wait for its result.
    const result = await processBacklogOrder(orderId);

    console.log(`Workflow completed for ${orderId}`);

    return result;
}
