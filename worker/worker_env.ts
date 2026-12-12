import { DurableObjectNamespace, AnalyticsEngine, R2Bucket, KVNamespace, Queue, Ratelimiter, VpcService, K2Producer } from './deps.ts';

export interface WorkerEnv {
    readonly instance: string;
    readonly deployTime?: string;
    readonly deployRepositoryUrl?: string;
    readonly deploySha?: string;
    readonly deployFrom?: string;
    readonly backendNamespace: DurableObjectNamespace;
    readonly backendSqlNamespace: DurableObjectNamespace;
    readonly adminTokens?: string;
    readonly previewTokens?: string;
    readonly redirectLogNotificationDelaySeconds?: string;
    readonly dataset1?: AnalyticsEngine;
    readonly productionDomain?: string;
    readonly origin?: string;
    readonly cfAnalyticsToken?: string;
    readonly turnstileSitekey?: string;
    readonly turnstileSecretKey?: string;
    readonly podcastIndexCredentials?: string;
    readonly blobsBucket?: R2Bucket;
    readonly roBlobsBucket?: R2Bucket;
    readonly kvNamespace?: KVNamespace;
    readonly queue1?: Queue;
    readonly queue1Name?: string;
    readonly queue2?: Queue;
    readonly queue2Name?: string;
    readonly roRpcClientParams?: string;
    readonly debugWebhookUrl?: string;
    readonly baselimeEventsUrl?: string;
    readonly baselimeApiKey?: string;
    readonly limiter1?: Ratelimiter;
    readonly xfetcher?: string;
    readonly qhiVpc?: VpcService;
    readonly hitsStream?: K2Producer;
    readonly hitsConsumer?: string;
}
