
import {
    proxyActivities,
    defineSignal,
    setHandler,
    CancellationScope
} from "@temporalio/workflow";

import type * as activities from "../activities/backlog-order-signal.activities";

export const cancelBacklogOrderSignal =
    defineSignal("cancelBacklogOrder");

const {
    processBacklogOrderWithSignal
} = proxyActivities<typeof activities>({
    startToCloseTimeout: "2 minutes",
    heartbeatTimeout: "5 seconds",
    retry: {
        maximumAttempts: 1
    }
});

export async function backlogOrderSignalWorkflow(
    orderId: string
): Promise<string> {

    console.log(`Workflow started for ${orderId}`);

    // Capture the Workflow's root cancellation scope.
    const workflowScope = CancellationScope.current();

    setHandler(cancelBacklogOrderSignal, () => {
        console.log(`Cancellation Signal received for ${orderId}`);

        // Cancel the Workflow's root scope.
        workflowScope.cancel();
    });

    try {
        const result = await processBacklogOrderWithSignal(orderId);

        console.log(`Workflow completed for ${orderId}`);
        return result;

    } catch (error) {

        console.log(`Workflow cancellation/error for ${orderId}`);

        throw error;
    }
}
