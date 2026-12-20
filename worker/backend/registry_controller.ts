import { DurableObjectStorage } from '../deps.ts';
import { AdminDataRequest, AdminDataResponse, DOInfo, isValidDOInfo, RpcClient, Unkinded } from '../rpc_model.ts';
import { queryStorage } from './storage.ts';

const VERSION = '20261220f';

export async function register(info: DOInfo, storage: DurableObjectStorage) {
    await storage.put(`reg.id.${info.id}`, info);
}

export async function listRegistry(storage: DurableObjectStorage): Promise<DOInfo[]> {
    const map = await storage.list({ prefix: 'reg.id.' });
    return [...map.values()].filter(isValidDOInfo);
}

export async function adminExecuteDataQueryRegistry({ operationKind, targetPath, parameters = {} }: Unkinded<AdminDataRequest>, storage: DurableObjectStorage, durableObjectName: string, colo: string, durableObjectClass: string): Promise<Unkinded<AdminDataResponse>> {
    if (operationKind === 'select' && targetPath === '/registry2') {
        const { filter } = parameters;
        const infos = await listRegistry(storage);
        const results = typeof filter === 'string' ? infos.filter(v => v.name.includes(filter)) : infos;
        return { message: `Total DOs registered: ${infos.length}`, results };
    }
    if (operationKind === 'select' && targetPath === '/registry2/state') return { results: [ { version: VERSION, colo, name: durableObjectName, class: durableObjectClass } ] };
    if (operationKind === 'select' && targetPath === '/registry2/storage') return await queryStorage(storage, parameters);
    

    throw new Error(`Unsupported registry query`);
}
