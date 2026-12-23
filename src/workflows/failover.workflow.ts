
import { proxyActivities } from "@temporalio/workflow";

const { failoverActivity } = proxyActivities<{
    failoverActivity(): Promise<string>;
}>({
    startToCloseTimeout: "45 seconds",

    retry: {
        maximumAttempts: 3,
        initialInterval: "5 seconds",
        backoffCoefficient: 1
    }
});

export async function failoverWorkflow() {

    const result = await failoverActivity();

    return {
        workflowStatus: "COMPLETED",
        activityResult: result
    };
}
