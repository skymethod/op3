import { chunk, DurableObjectStorage } from '../deps.ts';
import { DoNames } from '../do_names.ts';
import { AdminDataRequest, AdminDataResponse, DOInfo, isValidDOInfo, RpcClient, Unkinded } from '../rpc_model.ts';
import { queryStorage } from './storage.ts';

const VERSION = '20261220d';

export async function register(info: DOInfo, storage: DurableObjectStorage) {
    await storage.put(`reg.id.${info.id}`, info);

    // const objs = await listRegistry(storage);
    // for (const obj of objs) {
    //     console.log(toShortString(obj));
    // }
    // console.log(`Total DOs registered: ${objs.length}`);
}

export async function listRegistry(storage: DurableObjectStorage): Promise<DOInfo[]> {
    const map = await storage.list({ prefix: 'reg.id.' });
    return [...map.values()].filter(isValidDOInfo);
}

export async function adminExecuteDataQueryRegistry({ operationKind, targetPath, parameters = {} }: Unkinded<AdminDataRequest>, storage: DurableObjectStorage, durableObjectName: string, rpcClient: RpcClient, colo: string, durableObjectClass: string): Promise<Unkinded<AdminDataResponse>> {
    if (operationKind === 'select' && /^\/registry2?$/.test(targetPath)) return { results: await listRegistry(storage) };
    if (operationKind === 'select' && /^\/registry2?\/state$/.test(targetPath)) return { results: [ { version: VERSION, colo, class: durableObjectClass } ] };
    if (operationKind === 'select' && /^\/registry2?\/storage$/.test(targetPath)) return await queryStorage(storage, parameters);
    if (operationKind === 'update' && targetPath === '/registry/reg2' && durableObjectName === DoNames.registry) {
        return await rpcClient.adminExecuteDataQuery({ operationKind: 'select', targetPath: '/registry2/state' }, DoNames.registry2);
    }
    if (operationKind === 'update' && targetPath === '/registry2/import' && durableObjectName=== DoNames.registry2) {
        const localById = Object.fromEntries((await listRegistry(storage)).map(v => [ v.id, v ]));
        const { results = [] } = await rpcClient.adminExecuteDataQuery({ operationKind: 'select', targetPath: '/registry/storage', parameters: { prefix: 'reg.id.'} }, DoNames.registry);
        const records: Record<string, DOInfo> = {};
        const skipped: [ string, string][] = [];
        for (const result of results) {
            const [ key, info, ...rest ] = result as [ string, DOInfo ];
            if (!(typeof key === 'string' && isValidDOInfo(info) && Object.keys(rest).length === 0)) throw new Error(JSON.stringify({ key }));
            const local = localById[info.id];
            if (local && local.lastSeen > info.lastSeen) {
                // local is newer, skip
                skipped.push([ info.id, info.name ]);
                continue;
            }
            records[`reg.id.${info.id}`] = info;
        }
        for (const batch of chunk(Object.entries(records), 128)) {
            await storage.put(Object.fromEntries(batch))
        }
        return { message: `Imported ${Object.keys(records).length} records from ${results.length} results, skipped ${skipped.length}`, results: [ { skipped } ] };
    }

    throw new Error(`Unsupported registry query`);
}

//

// function toShortString(info: DOInfo): string {
//     const { id, name, colo, firstSeen, lastSeen, changes } = info;
//     let rt = `${name} ${id} ${colo} [${firstSeen} to ${lastSeen}]`;
//     const values: Record<string, string> = {};
//     for (const change of changes) {
//         const current = values[change.name];
//         if (current) {
//             rt += ` (${change.name}: ${current} -> ${change.value} at ${change.time})`;
//         }
//         values[change.name] = change.value;
//     }
//     return rt;
// }
