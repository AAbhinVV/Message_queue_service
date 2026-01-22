import { Worker, Job } from "bullmq";

const worker = new Worker("email-worker", async (job: Job) => {
    console.log(`Processing job with id ${job.id} and name ${job.name}`);
    // Simulate email sending
    console.log(`Sending email to ${job.data.to} with subject "${job.data.subject}"`);
    // Here you would integrate with an actual email service

    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate delay

    console.log(`Email sent to ${job.data.to}`);

}, {    connection: {
        host: "localhost",
        port: 6379
    }
})