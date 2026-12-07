# Node worker with Redis

The worker that Dekka's "Node worker with Redis" template deploys. It takes jobs from a [BullMQ](https://docs.bullmq.io) queue in Redis, and it adds a job every minute, so its logs show it working as soon as it starts.

The connection gives the worker `REDIS_URL`, and `QUEUE_NAME` picks the queue, which is `default` unless you set it.

To make it yours, copy this repository to your own GitHub account, replace the job in `worker.js` with your own work, and point the service at your copy in its settings. Your app adds jobs to the same queue with BullMQ's `Queue.add`.

To run it on your machine, set `REDIS_URL` to any Redis and run `npm install` and `npm start`.
