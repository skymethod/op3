import { assert, assertEquals } from '../tests/deps.ts';
import { computeUserAgentBotType, isBotIpHash } from './bots.ts';

Deno.test({
    name: 'isBotIpHash',
    fn: () => {
        const date = '2025-01-01';
        const referrerType = undefined;
        assert(isBotIpHash({ hashedIpAddress: '5a8ce5c15b702fb94c8684d273ffb51d3c0383c4', agentType: '', agentName: '', asn: '', destinationServerUrl: '', deviceName: '', regionCode: '', date, referrerType }));
        assert(!isBotIpHash({ hashedIpAddress: '5a8ce5c15b702fb94c8684d273ffb51d3c0383c3', agentType: '', agentName: '', asn: '', destinationServerUrl: '', deviceName: '', regionCode: '', date, referrerType }));
   
        assert(isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16591', destinationServerUrl: 'https://ondemand.kut.org/fdd/audio/download/kut/kut-news-now/20250124_KNN_PM.mp3?awCollectionId=gKeijBW&awEpisodeId=20250124_KNN_PM&ignore=mc.blubrry.com', deviceName: 'Windows Computer', regionCode: 'TX', date, referrerType }));
        assert(!isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16590', destinationServerUrl: 'https://ondemand.kut.org/fdd/audio/download/kut/kut-news-now/20250124_KNN_PM.mp3?awCollectionId=gKeijBW&awEpisodeId=20250124_KNN_PM&ignore=mc.blubrry.com', deviceName: 'Windows Computer', regionCode: 'TX', date, referrerType }));
        assert(!isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16591', destinationServerUrl: 'https://example.com/fdd/audio/download/kut/kut-news-now/20250124_KNN_PM.mp3?awCollectionId=gKeijBW&awEpisodeId=20250124_KNN_PM&ignore=mc.blubrry.com', deviceName: 'Windows Computer', regionCode: 'TX', date, referrerType }));
        assert(!isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16591', destinationServerUrl: 'https://ondemand.kut.org/fdd/audio/download/kut/another/20250124_KNN_PM.mp3?awCollectionId=gKeijBW&awEpisodeId=20250124_KNN_PM&ignore=mc.blubrry.com', deviceName: 'Windows Computer', regionCode: 'TX', date, referrerType }));
        assert(!isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16591', destinationServerUrl: 'https://ondemand.kut.org/fdd/audio/download/kut/kut-news-now/20250124_KNN_PM.mp3?awCollectionId=gKeijBW&awEpisodeId=20250124_KNN_PM&ignore=mc.blubrry.com', deviceName: 'Windows Computer', regionCode: 'OH', date, referrerType }));
        assert(!isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16591', destinationServerUrl: 'https://redirect.zencastr.com/r/episode/6a46c9b101c30d6740b24f27/size/89382626/video-files/679ceb1787082444de3f8c68/409d1d7e-7551-47c5-899c-4fbd765b71da.mp4', deviceName: 'Windows Computer', regionCode: 'OH', date, referrerType }));
        assert(isBotIpHash({ hashedIpAddress: 'asdf', agentType: 'browser', agentName: 'Chrome', asn: '16591', destinationServerUrl: 'https://redirect.zencastr.com/r/episode/6a46c9b101c30d6740b24f27/size/89382626/video-files/679ceb1787082444de3f8c68/409d1d7e-7551-47c5-899c-4fbd765b71da.mp4', deviceName: 'Windows Computer', regionCode: 'OH', date: '2026-08-23', referrerType }));

    }
});

Deno.test({
    name: 'computeUserAgentBotType',
    fn: () => {
        const record: Record<string, string[]> = {
            '': [
                '',
                'Mozilla/5.0 (Android 11; Mobile; rv:123.0) Gecko/123.0 Firefox/123.0',
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
            ],
            'bot-ua-bf': [
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_8) AppleWebKit/562.4 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/562.4 Edg/105.0.4489.17',
            ],
        };
        for (const [ key, uas ] of Object.entries(record)) {
            const expected = key === '' ? undefined : key;
            for (const ua of uas) {
                const actual = computeUserAgentBotType({ userAgent: ua });
                assertEquals(actual, expected, `'${ua}' -> ${actual}, expected ${expected}`);
            }
        }
    }
});
