import { Job, Queue } from "bullmq";
import type { EmailJob } from "./interfaces.js";


const queue = new Queue("email-queue", {
    connection: {
        host: "localhost",
        port: 6379
    }
})


type Emailpayload ={
    to: string,
    subject: string,
    body: string
}

class EmailProducer implements EmailJob<Emailpayload> {
    name = "email-job";
   

    constructor(private readonly queue: Queue) {}

    async execute(payload: Emailpayload): Promise<void> {
        const job =  await queue.add(this.name, payload);
        console.log(`Job with id ${job.id} added to the queue`);
    }

}

const producer = new EmailProducer(queue)

await producer.execute({
    to: "example@gmail.com",
    subject: "Hello",
    body: "This is a test email."
})





