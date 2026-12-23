
export async function failoverActivity(): Promise<string> {

    // Get the identity of the Worker process executing this Activity.
    const workerIdentity = process.env.WORKER_ID || "UNKNOWN";

    console.log("----------------------------------");
    console.log("FAILOVER ACTIVITY STARTED");
    console.log("Executing Worker:", workerIdentity);

    // Simulate a long-running business operation.
    await new Promise<void>((resolve) => {
        setTimeout(resolve, 30000);
    });

    console.log("Activity completed by:", workerIdentity);

    return `Activity successfully completed by ${workerIdentity}`;
}
