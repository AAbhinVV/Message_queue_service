import { BackoffOptions, JobState, Job } from "bullmq";


// export interface JobDefinition <TPayload> {
//     name: string,
//     // schema: ZodSchema<TPayload>,
//     retries?:number,
//     backoff?: BackoffOptions,
//     concurrency?: number,
// }

// export interface EmailInstance<TPayload> {
//     id: string,
//     name: string,
//     status: JobState,
//     payload: TPayload,
//     attempts: number,
//     createdAt: Date,
//     startedAt?: Date,
//     finishedAt?: Date,
//     error?: Error,
// }

// export interface WorkerHandler <TPayload> {
//     definition: JobDefinition<TPayload>,
//     handle(payload:TPayload, ctx: WorkerContext): Promise<void>,
// }

export interface EmailJob<Tpayload> {
    name: string,
    execute(payload: Tpayload): Promise<void>
}
