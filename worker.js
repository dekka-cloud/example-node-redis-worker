import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";

// REDIS_URL comes from the Redis database connected to this service, and QUEUE_NAME from its variables.
const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });
const queueName = process.env.QUEUE_NAME || "default";

const queue = new Queue(queueName, { connection });

// A job every minute, so the logs show the worker taking work as soon as it starts. Replace it with jobs your app adds.
await queue.upsertJobScheduler("heartbeat", { every: 60_000 }, { name: "heartbeat", data: { from: "example" } });

const worker = new Worker(
  queueName,
  async (job) => {
    console.log(`Processing ${job.name} ${job.id}`, job.data);
    return { doneAt: new Date().toISOString() };
  },
  { connection },
);

worker.on("completed", (job) => console.log(`Finished ${job.name} ${job.id}`));
worker.on("failed", (job, err) => console.error(`Failed ${job?.name} ${job?.id}: ${err.message}`));
console.log(`Waiting for jobs on the "${queueName}" queue`);

async function shutdown() {
  await worker.close();
  await queue.close();
  await connection.quit();
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
