
export type ApplePodcastsUserAgent = { appName: string, appVersion: string, cfVersion: string, dwVersion: string, trailer: string | undefined, cfVersionExtra: string | undefined };

export function parseApplePodcastsUserAgent(userAgent: string): ApplePodcastsUserAgent | undefined {
    if (/^Podcasts?y?\/\d{1,4}\.\d+(\.\d+[Ad]*)?( (\(app\..*?|[^\s]+|\[client-ip-hash:.*?\]|\(Apple Inc\..*?|\(Fl.*?|\(iPhone;.*?AppleCoreMedia.*?|\(Android RSS.*?|\(iOS;.*? podcast player.*?|\(.*?master project.*?|\(a personal podcast.*?|\(Golden Gate; Linux.*?|CFNetwork AppleCoreMedia|\(iPhone; iOS \d+\.\d+(\.\d+)?\)|\(self-hosted podcast server\)|\(iPhone; iOS\)|\(io.zats.podcast; iOS\)|\(Android; personal app\)))?$/.test(userAgent)) return undefined; // Podcasts/3.5.1, Podcasts/1530.3 Podcast/2.2 (app.podcast.cosmos; build:402; iOS 16.2.0) Alamofire/5.0.0-rc.3, Podcasts/2.4 [client-ip-hash:...]
    if (/ExoPlayerLib\//.test(userAgent)) return undefined; // Podcast/1.7.3 (Linux;Android 13) ExoPlayerLib/2.10.4
    if (/ model\/.*?hwp\//.test(userAgent)) return undefined; // Podcasts/3.9 iOS/17.2.1 model/iPhone12,3 hwp/t8030 build/21C66 (6; dt:205) AMS/1
    if (/^Podcasts\/\d.*iOS.*Scale\/\d/.test(userAgent)) return undefined; // Podcasts/1530.3 (iPad; iOS 17.4; Scale/1.00)
    if (/^Podcast\/\d+\.\d+\.\d+ linux /.test(userAgent)) return undefined; // Podcast/0.1.0 linux Linux 6.8.0-110-generic ...
    if (/^Podcaster\/\d+\.\d+( \(Android.*?\))?/.test(userAgent)) return undefined; // Podcaster/1.0 (Android), Podcaster/1.0 (Android; com.podcaster.app)
    if (/^Podcasts\/\d+(\.\d+(\.\d+)?)? \(/.test(userAgent)) return undefined;   // Podcasts/4025.100.4 (... fake
    if (userAgent.endsWith(' Darwin/24')) return undefined; // Podcasts/4025.510.1 CFNetwork/3826 Darwin/24
    const m = /^([^/\s]+)\/(\d+)(\.(\d+))?(\.(\d+))?(\.(\d+))? CFNetwork\/(\d+)(\.(\d+))?(\.(\d+))?(\.(\d+))?(\.(\d+))? Darwin\/(\d+)\.(\d+)\.(\d+)( (\(x86_64\)( [0-9A-Za-z]{6})?|Opendium|(?:\(x86_64\) )?\[client-ip-hash:.*?\]|[^\s]+))?$/.exec(userAgent);
    if (!m) throw new Error(`Unsupported Apple Podcasts user-agent: ${userAgent}`);
    const [ _, appName, 
        appVersion1, _appVersion2, appVersion2, _appVersion3, appVersion3, _appVersion4, appVersion4,
        cfVersion1, _cfVersion2, cfVersion2, _cfVersion3, cfVersion3, _cfVersion4, cfVersion4, _cfVersion5, cfVersion5,
        dwVersion1, dwVersion2, dwVersion3,
        _trailer, trailer,
    ] = m;
    const appVersion = `${pad(appVersion1)}.${pad(appVersion2)}.${pad(appVersion3)}.${pad(appVersion4)}`;
    const cfVersion = `${pad(cfVersion1)}.${pad(cfVersion2)}.${pad(cfVersion3)}.${pad(cfVersion4)}`;
    const dwVersion = `${pad(dwVersion1)}.${pad(dwVersion2)}.${pad(dwVersion3)}.${pad()}`;
    const cfVersionExtra = typeof cfVersion5 === 'string' ? pad(cfVersion5) : undefined;
    return { appName, appVersion, cfVersion, dwVersion, trailer, cfVersionExtra };
}

//

function pad(versionComponent: string | undefined = '0') {
    if (!(versionComponent.length <= 4)) throw new Error(`Bad versionComponent: ${versionComponent}`);
    return versionComponent.padStart(4, '0');
}
