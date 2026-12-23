
import { Context } from "@temporalio/activity";
import { CancelledFailure } from "@temporalio/common";
import { setTimeout as delay } from "node:timers/promises";

export async function processBacklogOrderWithSignal(
    orderId: string
): Promise<string> {

    const context = Context.current();
    const signal = context.cancellationSignal;

    const startTime = new Date();

    console.log("--------------------------------");
    console.log(`Starting order: ${orderId}`);
    console.log(`Start time: ${startTime.toLocaleTimeString()}`);

    try {

        // Simulate a 30-second business operation.
        // Heartbeat periodically so Temporal can detect
        // cancellation and notify the Activity.

        for (let step = 1; step <= 30; step++) {

            context.heartbeat({
                orderId,
                completedSeconds: step
            });

            await delay(1000, undefined, { signal });
        }

    } catch (error) {

        if (signal.aborted) {

            console.log(`Cancellation received for: ${orderId}`);

            throw new CancelledFailure(
                `Order ${orderId} processing cancelled`
            );
        }

        throw error;
    }

    const endTime = new Date();

    console.log(`Completed order: ${orderId}`);
    console.log(`End time: ${endTime.toLocaleTimeString()}`);
    console.log("--------------------------------");

    return `Order ${orderId} processed successfully`;
}
