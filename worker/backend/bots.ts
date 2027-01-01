export type BotType = 'bot' | 'bot-lib' | 'unknown-bot' | 'bot-ip' | 'opera-desktop-sans-referrer' | 'no-ua' | 'podverse-web-preload' | 'web-widget-preload' | 'crosszone' | 'referrer-preload' | UserAgentBotType;
export type UserAgentBotType = 'bot-ua-bf';
const UserAgentBotTypes: UserAgentBotType[] = [ 'bot-ua-bf' ];

export function computeBotType({ agentType, agentName = '', deviceType, referrerName, tags = '', date }: { agentType: string, agentName?: string, deviceType?: string, referrerName?: string, tags?: string, date: string }): BotType | undefined {
    if (agentType === 'bot') return 'bot'; // easy
    if (agentType === 'bot-library') return 'bot-lib'; // user-agents-v2 type='library' with category='bot'
    if (agentType === 'unknown' && /(bot|crawler|spider)/i.test(agentName)) return 'unknown-bot'; // "bot", "crawler" or "spider" in the user-agent string for unknown agents
    if (agentName === '') return 'no-ua'; // no user-agent header provided in the request (or blank) - majority found from Amazon IPs
    if (EXTRA_BOT_USER_AGENTS.includes(agentName)) return 'bot'; // not in opawg yet

    // 2022-12-12: Observed Opera desktop pre-downloading all enclosures for rss feeds added to "My Sources" - they have no referrer
    if (agentType === 'browser' && agentName === 'Opera' && deviceType === 'computer' && referrerName === undefined) return 'opera-desktop-sans-referrer';

    // 2024-03-08: Observed Podverse embedded player widget and first-party player requesting the entire file before user playback (preload="metadata")
    if (agentType === 'browser' && referrerName === 'Podverse') return 'podverse-web-preload';

    // 2024-03-11: Observed two other embedded player widgets requesting the entire file before user playback (preload="metadata")
    if (agentType === 'browser' && agentName === 'Podfriend' && tags.includes('web-widget')) return 'web-widget-preload';
    if (agentType === 'browser' && agentName === 'JustCast' && tags.includes('web-widget') && date < '2024-03-19') return 'web-widget-preload'; // 2024-03-19: fixed!

    // 2024-08-21: Found ips with evidence of automated/bot-like requests
    if (tags.includes('bot-ip')) return 'bot-ip';

    // 2025-08-09: Unknown crosszone requests - subrequests from other cf workers use the hardcoded crosszone ip (not the listener ip)
    if (tags.includes('unknown-crosszone')) return 'crosszone';

    // 2026-09-13: Observed four web players requesting the entire file before user playback
    if (date >= '2026-08-01' && referrerName && [ 'noagendashow.net', 'talks.co', 'religionnews.com' ].includes(referrerName)) return 'referrer-preload';
    if (date >= '2026-08-01' && date <= '2026-11-21' && referrerName === 'PodMatch') return 'referrer-preload'; // 2026-12-10: verified fixed in 2026-11-21

    // 2026-09-17: Observed web player preload
    if (date >= '2026-09-10' && referrerName === 'mytuner-radio.com') return 'referrer-preload';

    // 2026-12-06: Obvious user-agent spoofs
    for (const t of UserAgentBotTypes) {
        if (tags.includes(t)) return t;
    }
}

export const EXTRA_BOT_USER_AGENTS = [
    'AcademicInterviewReader/1.0',
    'ai-music-detector-benchmark-downloader/0.1',
    'aidetect/0.1',
    'airabbitCatalog/0.1 (+https://github.com/airorbit; stream directory health checker)',
    'AIXBrowser-Podcast-Playback-Check/1.0',
    'AMA-Podcast-Research/1.0 (audio diarization; local research)',
    'AMA-Research-stage234/1.0',
    'amilabs-interleaved-research/0.1 (sanghyun@amilabs.xyz)',
    'ANTWORT-research/0.1',
    'AppleFictionPodcastDownloader/9.0',
    'ART19-Transcoder-Zwei/2.0.610 (+https://art19.com) Node.js/22.23.1',
    'ART19-Transcoder-Zwei/2.1.675 (+https://art19.com) Node.js/24.18.0',
    'ART19-Transcoder-Zwei/2.1.708 (+https://art19.com) Node.js/24.21.0',
    'asr-multilingual-downloader/2 (research; contact peter)',
    'Atlas Podcast Indexer/1.0 (+https://atlas.podcastdiscovery.com; hello@podcastdiscovery.com)',
    'Attentra/0.1',
    'audio-corpus-fetch/1.0 (research; polite, rate-limited)',
    'AudioAgiPodcastStereoProbe/0.1 (personal speech research)',
    'AudioCheck/1.0',
    'AudioCorpusPipeline/1.0',
    'AudioDramaArchive/1.0 (podcast RSS listener)',
    'AudioDramaResearch/1.0 (podcast feed validation)',
    'audiolane/0.1 (personal study library; polite, cached)',
    'audion-ai/1.0 (+https://audion.ai)',
    'audioscrape-backfill-feeder/1.0',
    'audiosearch-analysis/0.6',
    'AudioXL-MediaRecovery/1.0',
    'BargoTranscribeWorker/1.0',
    'BelgianFrenchUsage/2.0 public-RSS research archive',
    'BibleStudy/1.0 (+https://biblestudy.hive-project.com)',
    'BitcoinEducationArchive/1.0',
    'boostmebitch-measure/1.0',
    'BR-SiteMonitor/1.6 (+https://portal.learnwell.net/status/)',
    'BunkEntertainmentPodcastMonitor/1.0 (chris@bunkentertainment.com)',
    'CarmenASRResearch/1.0 (+https://askcarmen.eu)',
    'CastleASRBackfill/1.0 (+https://castle.fm)',
    'CastopodMobile/0.1 (transcriber)',
    'cc-podcast-audio/1.0 (research download of Creative Commons licensed podcasts; andrew.yates@jhu.edu)',
    'ChariotPodcastFetcher/1.0',
    'CityRadioV4V/0.1 (+private test)',
    'CLR-PromoEngine/1.0',
    'CodexPodcastTranscriber/1.0',
    'commoncrawl-video-screen/1.0',
    'Cormorant-Podcast-Audio-Check/1.0',
    'CREscope/1.0 (podcast research pipeline)',
    'csv-link-downloader/1.0',
    'CultureAI-LiveWatch/1 (+https://cultureai.com)',
    'CyberToolchain-Corpus/0.1 (+https://cybertoolchain.github.io)',
    'CyotekWebCopy/1.9 CyotekHTTP/6.4',
    'daily-digest/0.1 (+https://github.com/ahmadalli/jumbled/tree/main/projects/daily-digest)',
    'DataCollectPodcastIndex/1.0 (hao.wang@estie.co.jp)',
    'DataCollectSpotify/1.0 (conan1024hao@gmail.com)',
    'DataDownloader/0.1 (academic research; Danish speech corpus)',
    'DataGen podcast fetch/1.0',
    'DCP-TTS-podcast-harvester/1.0 (research speech corpus; podcast client)',
    'ddt-vault-ingest/1.0',
    'DeepDuplexDataFactory/1.0 (+https://github.com/deepduplex)',
    'deulli-ingest/0.1 (+research use)',
    'DialFlipper/1.0 podcast-transcript-worker',
    'DialogueCollector/1.0',
    'DiarizationPodcastDownloader/1.0 (public episode download), Wispr-Diarization-Research/0.1',
    'DiarizationPodcastDownloader/1.0 (public episode download)',
    'dossier/0.1 (podcast research; contact via repo)',
    'DoubleTap-LivePlayout-Ingest/1.0 (+https://blindguystudio.com)',
    'Drupal/11.4.14 (+https://www.drupal.org/) GuzzleHttp/7',
    'DSC-Archive-Download/1.0',
    'DuplexChat-dataset-fetcher/1.0 (academic speech research; one-time fetch of episodes listed in the DuplexChat manifest)',
    'DuplexChatAudio/1.0',
    'duplexdata-research/0.1',
    'DuplexForge-Harvest/0.1 (speech podcast research)',
    'DuplexIO/0.1 (podcast conversation pipeline evaluation)',
    'DuplexPipeline/2.0',
    'EarWitnessAcquisition/1.0 (research project)',
    'edgewise-podcast-harvest/0.1',
    'ELLIOT-podcast-research/1.0 (+https://huggingface.co/gijs; non-commercial speech research)',
    'EnglishPodcastRSSCrawler/1.0 (+RSS metadata collection)',
    'EngramPodcastHarvester/0.1 (+https://github.com/)',
    'EntropyVoiceDownloader/0.1',
    'eva-podcast-catalog/1.0',
    'fedcom-capture/1.0',
    'feed-research-probe/0.1 (podcast metadata study)',
    'FeedBurner/1.0 (http://www.FeedBurner.com)',
    'FeedScanner/1.0',
    'FennecCastServer/1.0',
    'FrenchSpeechInventory/1.0',
    'fullduplex-research-audio-fetch/0.1',
    'fzjuelich-bot',
    'GladiaPodcastScraper/1.0 (+https://gladia.io; research dataset)',
    'GladiaPodcastScraper/2.0-rs (+https://gladia.io; research dataset)',
    'globalping probe (https://github.com/jsdelivr/globalping)',
    'GoldfishSignal/0.1 (+https://goldfish.markets)',
    'GranaryDatasetDownloader/1.0',
    'HebrewPodcastsResearch/0.1 (academic research, Hebrew University of Jerusalem)',
    'HiddenPod/1.0',
    'HiddenPodPipeline/1.0 (audio-quality-analysis; +https://hiddenpod.com)',
    'IdeaEngineResearch/1.0 (public evidence)',
    'InfobayPodcastIndexPipeline/1.0 (research; contact: Infobay AI Labs)',
    'instance:5045-slk-podcast-scraper@prdapp47',
    'InworldTTS-DataPipeline/1.0 (+research dataset collection; contact yufei@inworld.ai)',
    'IQ-speech-study/1.0',
    'IssueChecker/1.0 (podcast feed reader)',
    'jili-language-collector/1.0',
    'K Capital AVATAR archive (podcast keep-fresh; admin@k-capital.ch)',
    'kb-podcast-ingester/1.0',
    'KevinHuInvestmentPodcastResearch/0.4 (episode asset audit)',
    'koalaforge-podcast-refresh/1.0 (+https://muse.ai)',
    'KoshUrlCopy/0.1',
    'kweb-wikify/0.1 (podcast player)',
    'kyutai-research-sampler/1.0 (dataset audit; contact: atsumoto.ohashi@kyutai.org)',
    'LanternDirectoryFeedValidator/1.0',
    'LeadDealsMediaCheck/1 (+admin)',
    'Lexicast/0.1.0 (+https://lexicast.ai/podcasters)',
    'ListenRisePodcastFetcher/2.0',
    'LocalPodcastArchive/2.0 (personal offline player)',
    'Lumina/1.4.5 personal RSS reader',
    'luna-podcatcher/0.1 (+downloader)',
    'media-library-podcast-sample/0.3 (podcast research; one download per episode)',
    'media-rss-transcripts/1 (personal podcast archive)',
    'Melo/1.0 (+https://themelo.in)',
    'MEM personal transcripts research pipeline (mem10121@nyu.edu)',
    'Mimia/1.0 (+https://github.com/clairemcwhite/mimia)',
    'Miso-S2S-RSS-Collector/2.0',
    'moonshine-podcast-crawl/1.0 (+https://podcastindex.org)',
    'MovieNight/1.9 (home podcast reader)',
    'Mozilla/5.0 (BitcoinQuest Beats verifier)',
    'Mozilla/5.0 (CAE tenant ingest)',
    'Mozilla/5.0 (compatible; ArtemRSSDirectory/2.0; +https://static.sashakuzina.com/rss-directory/rss_sources.csv)',
    'Mozilla/5.0 (compatible; asr-multilingual-downloader/2; research; contact peter)',
    'Mozilla/5.0 (compatible; AudioFictionArchive/1.0)',
    'Mozilla/5.0 (compatible; AudioScreener/0.1)',
    'Mozilla/5.0 (compatible; BibleStudy-subtitles/1.0; podcast-enclosure fetch for personal subtitling; contact via biblestudy.hive-project.com)',
    'Mozilla/5.0 (compatible; BibleStudy-subtitles/1.0; podcast-enclosure fetch for personal subtitling)',
    'Mozilla/5.0 (compatible; bulk-downloader/1.0)',
    'Mozilla/5.0 (compatible; cc-video-dataset/1.0)',
    'Mozilla/5.0 (compatible; ContentAnalyzer/1.0; SEO Research Tool)',
    'Mozilla/5.0 (compatible; DCDAudioIngest/1.0)',
    'Mozilla/5.0 (compatible; dispatch/1.0)',
    'Mozilla/5.0 (compatible; DuplexChatFetch/1.0)',
    'Mozilla/5.0 (compatible; EchoSponsorbook/1.0)',
    'Mozilla/5.0 (compatible; fatpod-podcast-transcriber/1.0)',
    'Mozilla/5.0 (compatible; FlexiLingo subtitle sync)',
    'Mozilla/5.0 (compatible; InvisibleNetwork-PodcastCheck/1.0; +https://invisiblenetwork.ai/about#podcasts)',
    'Mozilla/5.0 (compatible; jamie-loader/1.0)',
    'Mozilla/5.0 (compatible; no-agenda-diarization-tool/1.0)',
    'Mozilla/5.0 (compatible; noagenda-downloader/1.0)',
    'Mozilla/5.0 (compatible; NoAgendaArchiveDownloader/1.0)',
    'Mozilla/5.0 (compatible; podcast-archive/1.0)',
    'Mozilla/5.0 (compatible; podcast-archiver)',
    'Mozilla/5.0 (compatible; podcast-audio-fetch/1.0)',
    'Mozilla/5.0 (compatible; podcast-collection/1.1; NYU CSMaP research)',
    'Mozilla/5.0 (compatible; podcast-dataset-builder/1.0)',
    'Mozilla/5.0 (compatible; podcast-duration/1.0)',
    'Mozilla/5.0 (compatible; podcast-research-client/1.0)',
    'Mozilla/5.0 (compatible; podcast-research-downloader/1.0)',
    'Mozilla/5.0 (compatible; podcast-research-fetcher/0.1)',
    'Mozilla/5.0 (compatible; podcast-research-sampler/1.0)',
    'Mozilla/5.0 (compatible; podcast-search-student-project)',
    'Mozilla/5.0 (compatible; podcast-transcriber/1.0)',
    'Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)',
    'Mozilla/5.0 (compatible; PodcastDataBench/1.0; +https://example.invalid/asr-prep)',
    'Mozilla/5.0 (compatible; PodcastFeedReader/1.0)',
    'Mozilla/5.0 (compatible; PodcastUrlChecker/1.0)',
    'Mozilla/5.0 (compatible; PodricBot/1.0; +http://podric.com)',
    'Mozilla/5.0 (compatible; PublicPodcastResearchCollector/1.0; +RSS-based; respectful-rate-limit)',
    'Mozilla/5.0 (compatible; RadioDB-parser/0.1)',
    'Mozilla/5.0 (compatible; research-inventory/0.1)',
    'Mozilla/5.0 (compatible; research-podcast-fetch/1.0)',
    'Mozilla/5.0 (compatible; social-post podcast indexer)',
    'Mozilla/5.0 (compatible; SputnikTranscribe/1.0; +https://sputnikintelligence.com)',
    'Mozilla/5.0 (compatible; telos-audio-crawl/1.0)',
    'Mozilla/5.0 (compatible; TFTSPrivateStudyArchive/1.0)',
    'Mozilla/5.0 (compatible; Thinkbot/0.5.8; +In_the_test_phase,_if_the_Thinkbot_brings_you_trouble,_please_block_its_IP_address._Thank_you.)',
    'Mozilla/5.0 (compatible; TrackPodcasts/1.0; +https://trackpodcasts.com)',
    'Mozilla/5.0 (compatible; TrimBrain/1.0; +https://trimbrain.ai)',
    'Mozilla/5.0 (compatible; ZipiFeedCheck/1.0)',
    'Mozilla/5.0 (compatible; ZvukIngest/1.0; +https://zvuk.com)',
    'Mozilla/5.0 (Consilience Library harvest; MP26)',
    'Mozilla/5.0 (family offline library)',
    'Mozilla/5.0 (japanese-practice)',
    'Mozilla/5.0 (ListinUpPodcastArchive/1.0)',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 BatchPublicWorker/1.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) podcast_dl/1.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) podcast-research/1.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) podcast-research-local',
    'Mozilla/5.0 (Macintosh) board-advisor/1.0 (personal research index)',
    'Mozilla/5.0 (Macintosh) personal-archive',
    'Mozilla/5.0 (Macintosh) podcast-archive-downloader',
    'Mozilla/5.0 (Macintosh) podcast-chapter-survey',
    'Mozilla/5.0 (offline archive; personal research)',
    'Mozilla/5.0 (pb-midroll)',
    'Mozilla/5.0 (personal archive download)',
    'Mozilla/5.0 (personal podcast archiver)',
    'Mozilla/5.0 (personal podcast downloader)',
    'Mozilla/5.0 (podcast client; research)',
    'Mozilla/5.0 (podcast client) exp1-podcast-transcripts',
    'Mozilla/5.0 (podcast client)',
    'Mozilla/5.0 (podcast research client)',
    'Mozilla/5.0 (podcast research; contact: research@example.com)',
    'Mozilla/5.0 (podcast research; personal use)',
    'Mozilla/5.0 (podcast-archiver; personal offline use)',
    'Mozilla/5.0 (podcast-downloader)',
    'Mozilla/5.0 (podcast-fetcher)',
    'Mozilla/5.0 (podcast-harvest; research)',
    'Mozilla/5.0 (podcast-pipeline forward worker)',
    'Mozilla/5.0 (podcast-player-check)',
    'Mozilla/5.0 (podcast-research)',
    'Mozilla/5.0 (podcast-sync)',
    'Mozilla/5.0 (PrettyData Industry Watch)',
    'Mozilla/5.0 (research download)',
    'Mozilla/5.0 (research)',
    'Mozilla/5.0 (signalmusic podcast-dl)',
    'Mozilla/5.0 (Sofia podcast downloader)',
    'Mozilla/5.0 (speech-research podcast fetcher)',
    'Mozilla/5.0 (studio-dx media guard)',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) BibleStudy/1.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) NoAgendaArchiver/2.2',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) PodcastCorpus/1.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) PodcastResearch/1.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) podtag/1.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64) spreaker-cpt-collect/1.0',
    'Mozilla/5.0 (X11; Linux x86_64) AeVox-research/0.1',
    'Mozilla/5.0 (X11; Linux x86_64) BibleStudy/1.0',
    'Mozilla/5.0 (X11; Linux x86_64) dsc-offline-archive (personal offline copy)',
    'Mozilla/5.0 (X11; Linux x86_64) HomeLabPodcastReader/1.0',
    'Mozilla/5.0 (X11; Linux x86_64) INA-DLWEB dlweb_podcast_ia_description/1.0',
    'Mozilla/5.0 (X11; Linux x86_64) podcast-dl/1.0',
    'Mozilla/5.0 (X11; Linux x86_64) podcast-transcripts/1.0 (personal archive)',
    'Mozilla/5.0 (X11; Linux x86_64) podmirror/1.1 (personal podcast client)',
    'Mozilla/5.0 (X11; Linux x86_64) proteus-podcast-research/1.0',
    'Mozilla/5.0 (X11; Linux x86_64) socrates-library/1.0 (private research archive)',
    'Mozilla/5.0 Gabble-feed-sample/1.0',
    'Mozilla/5.0 podcast-archive-downloader/1.0',
    'Mozilla/5.0 podcast-archiver)',
    'Mozilla/5.0 podcast-catalog',
    'Mozilla/5.0 podcast-client',
    'Mozilla/5.0 Skip2Spot-transcriber/2',
    'Mozilla/5.0 stereo-conversation-research/1.0',
    'msh-pdf-origin-canary/1',
    'MyApp/1.0',
    'na-download/1.0 (+https://noagendashow.net)',
    'Namarix-Ops/1.0 (+https://namarix.ai)',
    'napa-duration-probe/1',
    'narya-tts-data-jp-podcast-downloader/1.0',
    'navigator-gpu-agent/0.1',
    'NellPodcastCorpus/0.1 (+https://nell.ai)',
    'NeoLabPodcastArchive/1.0 (+https://neolab.ai/acquisition)',
    'NerraDashboardBot/1.0 (+https://nerranetwork.com/management.html)',
    'NerraPipelineValidator/1.0',
    'NigerianPodcastCorpus/0.1 (public RSS research acquisition)',
    'NMNU-V4V CityRadioV4V/0.1 (+private test)',
    'NoAgendaArchiveDownloader/1.0 (personal archival use)',
    'NoAgendaArchiveDownloader/1.0',
    'NoAgendaPersonalArchive/1.0 (individual listener; reasonable concurrency)',
    'NoAgendaPersonalArchive/1.0 (single sequential download)',
    'NoAgendaPersonalArchive/1.1 (personal podcast download)',
    'NoAgendaPersonalArchiveDownloader/1.0',
    'NoesisCorpus/1.0 (research)',
    'Not A;Brand";v="99", "Chromium";v="90", "Google Chrome";v="90',
    'nuance-net-ingest/0.1',
    'nuance-podcast-download/1.0',
    'NumberEightFetch Python/3.12',
    'OfflineAccess/0.1 podcast fetcher',
    'ohdio-archiver/1.0 (personal podcast downloader; one request at a time)',
    'okapirank/0.1 (+https://github.com/anselbrandt/okapirank)',
    'open-speech-dataset-builder/0.1 (research; low rate)',
    'open-speech-dataset-builder/0.1 (research)',
    'openclaw-feed-enclosure-check/1.0',
    'openthepod-transcribe-worker/1.0',
    'OpenWorldRadio-Podcast-Fast-Qualifier/1.0',
    'OrangeLight/1.0',
    'OrqaSupply/0.1 (research; https://orqa.co)',
    'OSzIronMan/1.0 (+https://oszgroup.com/protect.html; defensive threat recognition; contact bergerbiz@gmail.com)',
    'outbound-signals-podcast-transcribe/1.0 (research)',
    'Overcast Transcription Service (+http://overcast.fm/; iOS podcast app)',
    'overcast-agent (unknown version) CFNetwork/3896.200.61 Darwin/27.2.0',
    'PaidcastAudioFetcher/1.0 (+podcast benchmark)',
    'Parallax-Podcast-Archive/1.0',
    'Penn-APPC-podcast-research/0.1',
    'PersonalPodcastArchive/2.0',
    'Pinwheel/1.0 (podcast feed monitor)',
    'piqo-scribe/0.1',
    'pkb/0.1 (Podcast Knowledge Base)',
    'playerweek/0.1 (personal research archive)',
    'pod-intel/0.1 (Livingston Insights transcription)',
    'pod-monster/0.1.0 (+https://github.com/atdrago/pod-monster-native)',
    'PodApp-Dev/1.0',
    'podarch/0.1 (personal archive)',
    'podcaister/0.1 (+recording duration verification)',
    'Podcast catalog status check/1.0',
    'Podcast research fetcher/1.0 (University of Oxford)',
    'podcast_dl/1.0 (+https://example.local) Python-urllib',
    'podcast-archive-backfill/1.0 (personal archive)',
    'podcast-archiver/1.0 (personal archive; +https://github.com)',
    'podcast-archiver/1.0 (personal offline listening)',
    'podcast-archiver/1.0',
    'podcast-audio-reader/0.1 (research; downloads each public podcast episode once)',
    'podcast-brain/1.0 (personal archiving)',
    'podcast-classification-research/1.0 (academic; audio-download; caleb.eynon@chicagobooth.edu)',
    'podcast-coach-pipeline/0.2 (+mailto:support@mlguy.us)',
    'podcast-corpus-fetch/1.0 (automated research downloader)',
    'podcast-corpus/1.0 (research archive)',
    'podcast-data/0.1 (+https://github.com/local/podcast-data)',
    'podcast-dl/1.0 (personal podcast downloader)',
    'podcast-meta-crawl/1.0 (langsamer Forschungs-Crawl, resumierbar)',
    'podcast-miner/0.1 (+https://podcastindex.org)',
    'podcast-pipeline/0.1 (+https://github.com/)',
    'podcast-pipeline/0.2 (research ingest; feed reader)',
    'podcast-pull/1.0 (+personal podcast archive)',
    'podcast-repo-rss-parser/1.0',
    'podcast-research-client/1.0',
    'podcast-transcriber/0.1',
    'podcast-transcriber/1.0',
    'podcast-transcripts/1.0 (+personal transcript archiver)',
    'podcast-trend-intel/0.1',
    'PodcastAddictTranscriptionService/1.0 (+https://podcastaddict.com)',
    'PodcastAI-FeedValidator/1.0 (+https://podcastai.com/feed-validator)',
    'PodcastArchive/1.0 (personal homelab archive)',
    'PodcastArchive/1.0 (research audio collection)',
    'PodcastArchive/1.0',
    'PodcastArchiver/1.0',
    'PodcastASR/3.0',
    'PodcastAudioArchive/1.0',
    'PodcastAudioEditor/1.0 (personal podcast download)',
    'PodcastAudioFetcher/1.1',
    'PodcastAudioResearch/1.0 (+RSS enclosure downloader',
    'PodcastAudioResearch/1.0 (+RSS enclosure downloader)',
    'PodcastAvailabilityResearch/1.0',
    'PodcastClient/1.0',
    'PodcastCorpusBot/1.0 (+research dataset; contact zhangling@gmail.com)',
    'PodcastDataEnricher/2.0 (audio-research; admin@podcasthawk.com)',
    'PodcastDownloader/1.0 (+https://github.com/)',
    'PodcastDownloader/1.5 (PowerShell)',
    'PodcastEpisodeFetcher/1.0 (re-download of public podcast episodes; one request per host at a time)',
    'podcaster-de-audit/1.0 (German podcast catalog research by Infobay AI Labs; rate-limited 2 req/s; feeds + 500KB samples only)',
    'PodcastFeedReader/1.0',
    'PodcastFinder/1.0',
    'PodcastHarvester/1.0 (training data collection)',
    'podcastindex-downloader/1.0 (+https://podcastindex.org)',
    'Podcastistan archive intake/1.0',
    'PodcastLinkChecker/1.0',
    'PodcastPileNativeArchive/1.0',
    'PodcastPipeline',
    'PodcastRepublicWorkflow/1.0',
    'PodcastResearchArchive/1.0 (public RSS enclosures)',
    'PodcastResearchPipeline/1.0',
    'PodcastTopicResearch/1.0 (SURF Research Cloud)',
    'PodcastToText/1.0',
    'PodcastTranscriptDownloader/1.0',
    'PodcastTranscriptFetcher/1.0 (research use)',
    'podchaser-language-downloader/1.0',
    'PodFinder/1.0 (+https://podfinder.com)',
    'PodGraph-sante/1.0 (+https://podgraph.app)',
    'PodGraph/1.0 (+https://podgraph.ai; enricher)',
    'Podlinker-Enclosure-Check/1.0 (https://podlinker.com)',
    'PoDownloader/1.0 (RSS podcast downloader; contact: your_email@example.com)',
    'PodPulse/1.0 local-parakeet',
    'Podquest/0.1 (+https://podquest.app)',
    'podradio2-audio-reachability/0.2 (+aiohttp from SE)',
    'Podscan Collector/2.0 (+https://podscan.fm)',
    'Podscud/1.0 (Enclosure Liveness; +https://podscud.com)',
    'Podscud/1.0 (Feed Fetcher; +https://podscud.com)',
    'PodsonaClipRelay/1.0 (+https://podsona.ai/for-podcasters)',
    'PodsonaTranscriber/1.0 (podcast app; +https://podsona.ai/for-podcasters)',
    'PodSync/1.1 (Raspberry Pi podcast downloader)',
    'Podzone/1.0 (+https://podzone.fm; podcast indexing)',
    'PoliticalOS/0.1 (podcast archive; research)',
    'PopfilterPodcastIndexer/1.0',
    'primetime-video-pipeline/1',
    'Prism/0.1 (+local podcast transcription)',
    'proc-data-podcast-downloader/1.0',
    'Project-Vulcan-Podcast-Transcript/1.0',
    'PSW-Archive/1.0 (authorized member archive; contact: paul@example.com)',
    'public-audio-downloader/1.0',
    'PublicFrenchYouthPodcastArchive/1.0 (+offline-preservation)',
    'PulsewireV4V/0.6 enclosure verifier',
    'PurpleCougar/1.0 (podcast downloader)',
    'r2n/1.0 (+https://github.com/Buildtall-Systems/buildtall)',
    'RadioCheck/1.0',
    'RadioMaster+/1.3.0',
    'Reel/1.0 (length check)',
    'RESEARCH-01/1.0 (private research podcast reader)',
    'Reverb-Podcast/1.0 (+bcguardian.com)',
    'rss-migrator-qa',
    'rss-to-whisper/2.0.0 https://github.com/baz8080/rss_to_whisper',
    'rssfeedexporter/0.1 (podcast archiver; info@allCHGO.com)',
    'RunnyBunny-AudioPreflight/1.0',
    's2st-research-podcast-fetcher/1.0',
    'SalarybookResearch/1.0 (+mailto:naitik@salarybook.co.in)',
    'SchoumanTV-RoddelPraat-Archive/1.0',
    'scratch-lm-research-podcast-fetch/1.0 (private)',
    'scribe/0.1 (+https://github.com/Vycari/scribe)',
    'shelest-research-podcast-survey/0.1',
    'ShuttlePodcasts-ASR/1.0',
    'SOND-LinkCheck/1.0 (+https://sond.com)',
    'SOND-LinkCheck/1.0 (+https://sond.com/link-check)',
    'SonicPulse-EnterpriseAssurance/1.0 (+https://sonicpulse.ca)',
    'SoundsLikeATrip-catalogue/1.0',
    'SourceCatalogCheck/1.0',
    'SparkTutor/0.1 (personal podcast archiver)',
    'SpeechLakeMediaDownloader/0.1 (+public RSS media; provenance preserved)',
    'speedspeak-feed-survey/0.1',
    'sporc-pipeline/0.1',
    'spotify-tech-podcast-discovery/1.0',
    'SRN-External-Audit/1.0',
    'StableKraft-Feed-Parser/1.0',
    'stacapod/1.0 (playability check)',
    'Starcast-bench/1.0',
    'StarlingPodcastCollector/0.1 (+https://scm.mdeo.co/alee/project-starling)',
    'streamr-qos/1.0',
    'subscriber-rss-downloader/1.0',
    'SuperNerdResearch/1.0 (CFO knowledge research; contact richard@familyoffices.com)',
    'swyxdotio-podcast-migration/1.0',
    'sxm/adswizz/podcast-repo-rss-parser/1.0',
    'taddy-assets/0.1',
    'terondo-sonde/1.0',
    'TingDian/1.0 (podcast mirror for personal study)',
    'TopSurf-AudioPreflight/1.0',
    'TrackP-research/0.1',
    'transcript-fetcher/1.0',
    'TrelisPodcastIngest/1.0 (+https://trelis.com)',
    'TSUBAME-AsiaSpeechCatalog/1.0 (Podcast research)',
    'UB-podcast-research/0.1 (academic study of podcast content)',
    'umia-indexing-feed-sample/1 (+https://github.com/umia-core/indexing-module)',
    'varostream-qos/1.0 (+https://varostream.com)',
    'varostream-qos/1.0',
    'VimooAudioIngest/1.0',
    'Vincent-web-audio-pilot/0.2',
    'voiceai-harvest/0.2 (jeremy@hi-desk.de)',
    'voicegraph-audio-locator-verifier/0.1',
    'voicekit-fetch/0.13.0 (+audio transcription)',
    'Waaten Podcast Health/1.0',
    'WaveAI-STT/1.0',
    'web-audio-pilot/0.2',
    'website-deployment-verifier/1.0',
    'WhichPodcastClipBuilder/1.0 (+https://whichpodcast.com)',
    'WhichPodcastLinkCheck/1.0 (+https://whichpodcast.com)',
    'WhisperOpsPodcastCorpus/1.0 (+local research corpus)',
    'WorkSurvivalKit/1.28 (public music availability check)',
    'WPMU DEV Broken Link Checker Local Engine',
    'Yearn-Podcast-Importer/1.0',
    'YotoPodcastApi-ffprobe/1.0',
    'YoudaoDataHub-Collection/1.0',
];

export function isWebWidgetHostname(hostname: string): boolean {
    return knownWebWidgetHostnames.has(hostname);
}

export function computeUserAgentBotType({ userAgent: ua }: { userAgent: string }): UserAgentBotType | undefined {
    if (/\bChrome\/\d/.test(ua) && !/AppleWebKit\/537\.36\b/.test(ua)) return 'bot-ua-bf'; // "Chrome/" token present but WebKit isn't the frozen Blink value → fake
}

export function isBotIpHash({ hashedIpAddress, destinationServerUrl, asn, agentType, agentName, deviceName, regionCode, date, referrerType }: { hashedIpAddress: string, destinationServerUrl: string, asn: string, agentType: string, agentName: string | undefined, deviceName: string | undefined, regionCode: string, date: string, referrerType: string | undefined }): boolean {
    return botIpHashes.has(hashedIpAddress)
        || asn === '16591' && regionCode === 'TX' && agentName === 'Chrome' && deviceName === 'Windows Computer' && destinationServerUrl.includes('/ondemand.kut.org/') && destinationServerUrl.includes('kut-news-now') // google fiber
        || asn === '33425' && agentName === 'Mozilla/5.0 (compatible; V/1.0)' // coreweave (see below)
        || asn === '14618' && agentName === 'Chrome' && regionCode === 'VA' && deviceName === 'Apple Computer' && date === '2025-12-20' // amazon
        || asn === '396982' && agentType === 'browser' && (regionCode === 'IA' || regionCode === 'SC' || date >= '2026-05-28') && date >= '2026-01-18' // google
        || asn === '16509' && agentName === 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' && date >= '2026-02-04' // amazon
        || asn === '396982' && agentName === 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' && date >= '2026-03-02' // google
        || asn === '132203' && agentName === 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' && date >= '2026-03-13' // tencent
        || asn === '9908' && agentName === 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' && date >= '2026-08-14' // hong kong cable
        || asn === '24940' && agentType === 'browser' && date >= '2026-02-06' // hetzner
        || agentName === 'node' && (asn === '396982' || asn === '14618' || asn === '14061') // google, amazon, digitalocean
        || asn === '401560' && (agentName === 'Apple Podcasts' || agentName === 'Chrome') // onecable
        || asn === '2907' && agentType === 'browser' && (date === '2026-04-23' || date === '2026-05-01' || date >= '2026-05-11') // sinet
        || asn === '12876' && (agentName === 'ktor-client' || agentName === 'Ktor (kotlin)') && date >= '2026-05-27' // scaleway
        || asn === '16509' && (agentName === 'ktor-client' || agentName === 'Ktor (kotlin)') && date >= '2026-07-20' // amazon
        || date.startsWith('2026-05') && destinationServerUrl.includes('/hls.audio.buzzsprout.com/19084245/') && !destinationServerUrl.includes('/hls.audio.buzzsprout.com/19084245/master.m3u8')
        || (date >= '2026-08-21' && date <= '2026-08-23') && referrerType === undefined && (agentName === 'Chrome' || agentName === 'Generic WebKit') && destinationServerUrl.includes('/redirect.zencastr.com/') && destinationServerUrl.includes('/679ceb1787082444de3f8c68/')
        || asn === '16509' && agentName === 'AppleCoreMedia' && date >= '2026-09-10' && date <= '2026-09-12' // amazon
        || asn === '53735' // iren "ai cloud" https://iren.com/
        || agentType === 'browser' && (
               asn === '19148'  // leaseweb
            || asn === '7203'   // leaseweb
            || asn === '395954' // leaseweb
            || asn === '27411'  // leaseweb
            || asn === '393886' // leaseweb
            || asn === '60781'  // leaseweb
            || asn === '150436' // byteplus
            || asn === '201341' // centurian
            || asn === '203020' // hostroyale
            || asn === '203062' // alexroux
            || asn === '204646' // web2obj
            || asn === '62874'  // web2obj
            || asn === '209709' // code200
            || asn === '30058'  // fdcservers
            || asn === '3257'   // gtt
            || asn === '401152' // acedatacenters
            || asn === '64249'  // endoffice
            || asn === '9009'   // m247
            || asn === '42366'  // terratransit
            || asn === '132203' // tencent
            || asn === '4213'   // krypt
            || asn === '14618' && regionCode === 'VA' // amazon
            || asn === '16509' && (regionCode === 'OH' || regionCode === 'HE') // amazon
            || asn === '45899'  // vnpt corp
            || asn === '25820'  // it7 networks
            || asn === '30081'  // cachefly
            || asn === '714'    // apple
            || asn === '45102'  // alibaba
            || asn === '136907' && date === '2026-06-05' // huawei
            || asn === '62610' && date >= '2026-07-02' // zenlayer
            || asn === '32934' && date >= '2026-07-26' // facebook
            || asn === '136510' && date >= '2026-08-04' // streamline servers
            || asn === '396356' && date >= '2026-08-12' // latitude.sh
            || asn === '154049' && date >= '2026-09-19' // exatech
        )
        ;
}

//

const knownWebWidgetHostnames = new Set([
    'widget.podfriend.com',
    'widget.justcast.com',
]);

const botIpHashes = new Set([
    'c1cf85ed0bcb71afdc52ce52ad54cba30cf05a7e', // 2024-08-21 for 2024-08-19
    '055339109b8a6d1c0f508fb491fec8ca54526748', // 2024-08-21 for 2024-08-19
    '9d966be7e654e5404f0588652bfab78b58dfe3d4', // 2024-08-26 for 2024-08-25
    '30f72fe4ce0f92c2f65d67e8a77b46b28f7375f2', // 2024-09-11 for 2024-09-10
    '1643d6496a29bf30bf64abd49727e9b226fd4873', // 2024-09-12 for 2024-09-10to11
    '545c649ac9160b19bf7440382827caa7a2601da4', // 2024-09-14 for 2024-09-13
    'ea995be261fb3b6002cfd7c2cb8c9e1dc9dab520', // 2024-09-15 for 2024-09-14
    '33e55a2603cb15dd5bc8933134cbab31ff032808', // 2024-09-17 for 2024-09-16
    '73aef72c3f695b4583864abf7658dcc5970cf4d0', // 2024-09-17 for 2024-09-16
    '4323cdce763b110a7e9b09a7382b52457e1a1046', // 2024-10-02 for 2024-10-01
    '550ff36a29f8804f6f30692e55be72fe2f1ff24d', // 2024-10-02 for 2024-10-01
    'd16988e99c9444b0c1259414f15b6b750088a690', // 2024-10-02 for 2024-10-01
    'e14766cc89e6645cac8cb050ae8adfb547d8054e', // 2024-10-02 for 2024-10-01
    '1cdc9f8767f033808dd263e6df65ce18b6ecad94', // 2024-10-03 for 2024-10-02
    '516440b90ae705a7cdf3e2fcee430f89e5ab5251', // 2024-10-06 for 2024-10-05
    '2ab919bc715bd9982e07f0ea2a3b855847470dc0', // 2024-10-25 for 2024-10-24
    'c7fddc49f137f524f231bb5843fc227750839d34', // 2024-10-28 for 2024-10-26to27
    '10e1df51c6209d866006f706e88e97f4ced49517', // 2024-11-07 for 2024-11-05to06
    '436cda5cb7f9d0af522ee0537666bca1995cd242', // 2024-11-17 for 2024-11-14to16
    '69f31bd6f01cda7039eb8296ffacccf6c5f36591', // 2024-11-17 for 2024-11-14to16
    '845a8c7592953d9be57a8bb62db8aa083b85e329', // 2024-11-17 for 2024-11-14to16
    'dba29deb0809737e2f0ed34e603ac24dd0c73422', // 2024-11-17 for 2024-11-14to16
    'ee4e164b4ab2273dfa7f4ab3567879cf31c1c687', // 2024-11-17 for 2024-11-14to16
    'ef15dd9fce83d94c6bd2732610690be35fe74045', // 2024-11-17 for 2024-11-14to16
    'f7018c4219b6789b69106d216bba0d59fb1b8183', // 2024-11-17 for 2024-11-14to16
    '828e9645e4c49afea1c4a2a7e275c25f605d9d11', // 2024-12-05 for 2024-12-04
    '03c97f1f3af500762e85c4e0f9bffb11761f92bc', // 2025-02-10 for 2025-02-09
    '3fdb18a6d0fcc76289fe583b5ed7e0ce08c0f29a', // 2025-02-18 for 2025-02-17
    '7a161434362a72de547e647e2fa18e8b20215bf2',
    '1068c6c67d930e32b1cc7b1fbe003b042e157c97',
    'f3ecf1a0c1eb5c5dec292496b7a92dc23c42e653',
    '168bbd7dcea6742ab2c4daf7962a2b3b64bb4f18',
    'ae2121fda7ca5aee0949243fc5440c3dc0496f2f',
    '5e2a10c2cebe01d1d86a47bbf2dd719f6bf60c17',
    '0e55b387431541ce4c3404ad30aaedb1490937c6',
    '168e43b87c94fe15dc5da293ab8f4a838ed2c8de',
    'a1e7b9efe2bc09c0db4598ce579eb96bd30c9d99',
    'bc1400d11e1258fdcdfb53119c77a24151ca5735',
    '32f5ccf16fc6fd88dc790e3c59c202edf45129bc',
    '5a8ce5c15b702fb94c8684d273ffb51d3c0383c4',
    '44a1ffa89090b97a0078e017abc5b8d6a32fa745',
    '98af81e2e365569258f917870de7441a3c77c16d', // 2025-03-06 for 2025-02-20+
    'b50557114b28ff0a5305e9c9964d1bba7f4bfaf7', // 2025-03-07 for 2025-03-06
    '3cbce14d54b3eadad8b7ac748a0b66d04fb3d11c', // 2025-03-08 for 2025-03-07
    'ccbc06f31bfbb2de31fc13af2cca028ef76d3c4c', // 2025-03-09 for 2025-03-08
    '71f934c1654432344b1258ba7736edf87926cebb', // 2025-03-10 for 2025-03-09
    '6e14e49bfe04ce3552c480edfc94b3c4c37d082e', // 2025-03-13 for 2025-03-10
    '7d87debb8d1d457e91072434663cdfe12e8b76ca', // 2025-03-13 for 2025-03-10
    '6e14e49bfe04ce3552c480edfc94b3c4c37d082e', // 2025-03-13 for 2025-03-11
    'c55b7a990c6d86845c8401eee4fd25ec2136349b', // 2025-03-13 for 2025-03-11
    'c55b7a990c6d86845c8401eee4fd25ec2136349b', // 2025-03-13 for 2025-03-12
    'f3664a0dd9517dff6fbc1f7bf4b63318e2d6cac6', // 2025-03-13 for 2025-03-12
    '5e222642efa7475c2f1139df52964394be7529a2', // 2025-03-14 for 2025-03-13
    '9e5fec25f8e53897e76d58e7ad8643d46945c459', // 2025-05-15 for 2025-05-14
    '80291a84a72bbc46b16ff7e5586502377d6cf317', // 2025-05-21 for 2025-05-20
    '0f47ab0445eec3790582b0e177a1d1df54fdab6c', // 2025-05-23 for 2025-05-22
    '99792e9e816e254a08937772ce05e7189af2b08c', // 2025-05-26 for 2025-05-25
    'ad55ddeb7a42cad5cdad81cd32daec6dd0f18aae', // 2025-05-27 for 2025-05-26
    '15129f5517cd0f31bb081f17e0d43642498b4c37', // 2025-05-28 for 2025-05-27
    '2d0d74ba3d7f0f1b39b3258d96fff8b3d16cbd95', // 2025-05-28 for 2025-05-27
    'af63da28cf4ec66e95d08103aa8798362bce7eda', // 2025-05-28 for 2025-05-27
    'ed68f47ead6c584a24f229a405d6ca3c8d525530', // 2025-05-28 for 2025-05-27
    'ebf53675645d4053b8907f46ec263e553542eb95', // 2025-06-12 for 2025-06-11
    '94aeb210f990d09fe131a5b1635a5c4b08564a8a', // 2025-06-17 for 2025-06-16
    '2b213566e3a31109ae95e26e45e8ae083fc2b9f4', // 2025-06-29 for 2025-06-28
    'a4a5e364bf6257010a86f127541d4a2ea44fde3d', // 2025-06-29 for 2025-06-28
    'd4d12c537530247929e2f8c879d4be294f7c3851', // 2025-07-01 for 2025-06-30
    'e8742b5f3895533ef81a3d4399f032ed322bc31d', // 2025-07-04 for 2025-07-03
    '55a71a603b17cc1acced808321d4537b55485676', // 2025-07-13 for 2025-07-12
    'b677a7d648dddb4fbfc57913e0b8e3f1db569022', // 2025-07-13 for 2025-07-12
    '4a17378f128e28df2ab2cbffbb719eed106b054e', // 2025-07-16 for 2025-07-15
    '6f4a2f2984b109bdb0d67c362de0f046242cd269', // 2025-07-30 for 2025-07-29
    '3080af9c759ddf8482b9427f18f4a12e2f7f3ce4', // 2025-08-01 for 2025-07-31
    '1acee9cfd3c20970fbd5f1d644a5238049fe82f6', // 2025-08-05 for 2025-08-04
    'd93736faf20dd53ce89d6e2ffd567cbd285ab730', // 2025-08-05 for 2025-08-04
    'ee7bfc14e5ebadfcac0ab403d4e2061aab2f53c1', // 2025-08-09 for 2025-08-08
    'db2a64e741d755d040a5589571448dbdf000a6e7', // 2025-08-17 for 2025-08-15to16
    'b324e9082b0a90825742311d6c26719ffacce6ce', // 2025-08-26 for 2025-08-25
    '5caf1acac6e8864bdf76643a0bc63890e1467aa6', // 2025-08-29 for 2025-08-28
    'e951674e33c8c92b66100365be8415334a5d0ba2', // 2025-08-30 for 2025-08-29
    'd350700c457b47300a29484e6110647d1f4f1a8d', // 2025-09-03 for 2025-09-02
    '7fc2791c0cec15088a6c3aae46aa5431a1b06027', // 2025-09-04 for 2025-09-03
    '5d3ef0e09bf3a5b4131cb14caffd4f2c44676cc3', // 2025-09-06 for 2025-09-04to05
    '961258d488724eec7ffb340df316a215ce823f6f', // 2025-09-10 for 2025-09-09
    'fbe5f665ffd5b553d82d9bf130c64e9eece5f607', // 2025-09-10 for 2025-09-09
    '1949ac53bd2459e759800657072b7bfc537d03e7', // 2025-09-15 for 2025-09-14
    '31401cc0a9f67b5c374c5b9b82bc1e327e21ab19', // 2025-09-15 for 2025-09-14
    '566ce0753bfac39cbcb2d38c8ecfd06976ac7197', // 2025-09-15 for 2025-09-14
    'de7ae424171d167635d5e945f92f714448bca052', // 2025-09-15 for 2025-09-14
    '32a61502e041cecf695ec8efddc273c5177be5e2', // 2025-09-16 for 2025-09-14
    '28148fb712152513102076f3a2591d120d90a45d', // 2025-09-27 for 2025-09-26
    'e61ce00fd0594bcde256f5283582e49c40628c5b', // 2025-09-30 for 2025-09-29
    '87cd32c0b3c05595b0187d020f1cdd78e5ce73bf', // 2025-10-02 for 2025-10-01
    'c863733ffa8f82dff3d763064d1cda30bfcb83cf', // 2025-10-02 for 2025-10-01
    '823096e9d30eab7037111326bb663f5ea4b56da6', // 2025-10-03 for 2025-10-02
    '7c7e5ed2c72dfb7f8aa1b7dc256a1fd13871ae51', // 2025-10-04 for 2025-10-03
    '6986e0cd9a64eb8274a520c2473c36e2e65ff1e9', // 2025-10-05 for 2025-10-04
    '34192ee1ab2142731fad21f026527fdcee6e1584', // 2025-10-06 for 2025-10-05
    '921a2ebeff62eac546ec2a376ba0c215df095f94', // 2025-10-07 for 2025-10-06
    '6954a4c4ba8a6a8a34bd71a832cb297d87c97d08', // 2025-10-08 for 2025-10-07
    '0529cc505818edc16f1ed04ced914ffdb79732b2', // 2025-10-10 for 2025-10-09
    '0333d082a4417a08261273bdeecfc4ab3cd4eccf', // 2025-10-11 for 2025-10-10
    '0866f170eb681b1d23ccc33ffc8771b97051be03', // 2025-10-11 for 2025-10-10
    '130f52c5668d2404807b1857ee569f6c0a915bb2', // 2025-10-11 for 2025-10-10
    '175c3da63e54727a8761016478608a36c49246d2', // 2025-10-11 for 2025-10-10
    '25ce1f3c9a015145584ac6a27f77e202778ea6e9', // 2025-10-11 for 2025-10-10
    '309f910a046ba2dac5ba9a2b9b813e80fa0aaa50', // 2025-10-11 for 2025-10-10
    '338aa7c3dbb3f1568c3e8704ceb37053c1402d0e', // 2025-10-11 for 2025-10-10
    '444aed2ecb8da0f63171818e74dbda07eb712d3e', // 2025-10-11 for 2025-10-10
    '6efa80f94f496370287cdb3d575e753778309a8f', // 2025-10-11 for 2025-10-10
    '71ae4f0f67a9b8f47770bd0e5be146739bfde9d7', // 2025-10-11 for 2025-10-10
    '7ad2584053e627cedd8e4119e56c11a2d10a3aa6', // 2025-10-11 for 2025-10-10
    '7d6f02aaa2783269230b6bde0886a94a8e4b8906', // 2025-10-11 for 2025-10-10
    'efd3b56879c835a1d986893c0bb80de69fefec66', // 2025-10-11 for 2025-10-10
    'f7b8b173c662ce8d43e737ae9aba73c24afcc749', // 2025-10-11 for 2025-10-10
    '06f676292c8d87007ec3ec79f63c87c1fd05d0f0', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '1bf55306666f3064ffa84a5c5d0caa249b3df6dd', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '35e193bb70d73097b16f98dd284e45c73b123bf1', // 2025-10-12 for 2025-10-11 398465 rackdog    Chrome
    '436e2b2c3f0e081249335e5861ea86d6d353bdc8', // 2025-10-12 for 2025-10-11 398465 rackdog    Chrome
    '5610c6f4409f62e6c9800bd7f71c84c42e6e4124', // 2025-10-12 for 2025-10-11 398465 rackdog    Chrome
    '56d538b9b548563f39da16d1dfdf23aa35786b6e', // 2025-10-12 for 2025-10-11 396982 google     Chrome,Safari
    '7445432cc3b887d16924889f0387f437ea77b027', // 2025-10-12 for 2025-10-11 398465 rackdog    Chrome
    '74eb7c52d6b182f036ed60c9bb64552c793f9b63', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '7d2ff41411bb8ec9bf144371462b55faf5a63000', // 2025-10-12 for 2025-10-11 396982 google     Chrome,Safari
    '7ec34b4cb6e8302fcf01f7592aeafa174468f773', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '815c4dbb996ddeac66ad61027f236baf9eae93bf', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '8dca93c9b69b1618b16249a917261002823de91f', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '9315a9cc0880a83b5ec88b66f668688569fb6220', // 2025-10-12 for 2025-10-11 398465 rackdog    Chrome
    'a4a11721f7f0bb216a763f1743e58de9a34e05f8', // 2025-10-12 for 2025-10-11 398465 rackdog    Chrome
    'c60ee802f425a3b920059be546c2a602c755ae8e', // 2025-10-12 for 2025-10-11 396982 google     Chrome,Safari
    'cd59ea79296cdc41db82e2d25cdb17c8e7ec5145', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    'df752bbf6661373ce93531c63a4b07f2e7a4d936', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    'f8545b85516ad67c513a56c2b8fd945950d2d004', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    'feb09ba8632f7ea2949006f7c02ea8a72bb7c400', // 2025-10-12 for 2025-10-11 399296 rackdog    Chrome
    '063a9d7e21093f8ab332570b02adcb539ca4e004', // 2025-10-13 for 2025-10-12 396982 google     Chrome,Safari
    'dd515123a500b40589eaee72905a75c92ec32a5d', // 2025-10-13 for 2025-10-12 396982 google     Chrome,Safari
    '2ad0ef923753591f8ecca3d0677ec08aaed98f93', // 2025-10-15 for 2025-10-14 396982 google     Chrome,Safari
    '21068f1fdbaa356ef89759c376c202b75b441b3d', // 2025-10-18 for 2025-10-16 204415 nexgen     Mozilla/5.0 (compatible; PodcastDownloader/1.0)
    '777956698b4b0f18d58d13f1eef8f61bd924b28f', // 2025-10-18 for 2025-10-16 209    century    Chrome
    '1c2eceb20f01f649aa3d7d6ed4b4d79128152d15', // 2025-10-20 for 2025-10-19 16509  amazon     Chrome
    '76933aa76d9d312492f453613075a769ba3eda65', // 2025-10-20 for 2025-10-19 16509  amazon     Chrome
    'a047086d66d44f7051f874479f78e03b7ef04c05', // 2025-10-20 for 2025-10-19 16509  amazon     Chrome
    'a0a823f7962ed7c912efcf174a64e80db50fb027', // 2025-10-20 for 2025-10-19 16509  amazon     Chrome
    'fb5cf927d28adb1a940a551c0ea0f22d1d61d7ac', // 2025-10-20 for 2025-10-19 24940  hetzner    Chrome,Safari,Edge,Firefox
    '30b64f29576d0239eb7d6c8f0ac4e7edcaebdf4f', // 2025-10-21 for 2025-10-20 12876  scaleway   Mplayer, Windows Media Player
    '3c8be3e51b6b81462bee716cc30728aeead1346e', // 2025-10-21 for 2025-10-20 48090  dmzhost    Firefox
    'd69de8a319bd4b2b4d800b111ad0d7cb8e3ea5ee', // 2025-10-21 for 2025-10-20 16509  amazon     Chrome
    'cae9d8515527a5c84fe36713b2b279e23b8400ec', // 2025-10-22 for 2025-10-21 16509  amazon     Chrome
    '6259e266825587b0b4ce761925c2b02d9e0036b6', // 2025-10-22 for 2025-10-21 16509  amazon     Chrome
    '9fa41cc8729f8f9d1e4254cd5ad720b8ea6b2ed3', // 2025-10-23 for 2025-10-22 16509  amazon     Chrome
    'fe765bfd72275d6c22f60aa2b5f0c2039d7af0b7', // 2025-10-28 for 2025-10-27 396982 google     Chrome,Safari
    '2516177353bc8cd6637685248975a0263c76d78c', // 2025-10-30 for 2025-10-29 16509  amazon     poddl - podcast downloader
    '63640aea78cf162ee673ab7a4853099aef4ad9e1', // 2025-10-30 for 2025-10-29 16509  amazon     poddl - podcast downloader
    '92ee8dc4db8dc0751172885bca749f21b4de588a', // 2025-10-30 for 2025-10-29 16509  amazon     poddl - podcast downloader
    '97794061baa2ac7f9aef0446c892ddce2ea397c5', // 2025-10-30 for 2025-10-29 399296 rackdog    Chrome
    'b9aea9d2f837a5f22cb473dd2a31d42ca8dcd556', // 2025-10-30 for 2025-10-29 16509  amazon     poddl - podcast downloader
    'fc6efc2765ae71e82b7f4dfde89bc3da7cd8fc31', // 2025-10-30 for 2025-10-29 16509  amazon     poddl - podcast downloader
    '47192b18d73c54a44f2c107490342ec26f0e3491', // 2025-10-31 for 2025-10-30 16509  amazon     poddl - podcast downloader
    '69cccd48a717e0f83da36391fb0b64c1ac9dda0b', // 2025-10-31 for 2025-10-30 16509  amazon     poddl - podcast downloader
    '265eced116753bb7d47c903387d048d751190df0', // 2025-11-01 for 2025-10-31 202662 hytron     Chrome
    '628dcad0c6abcfaaf39dd352f2bf4da819c34c75', // 2025-11-01 for 2025-10-31 396982 google     Chrome,Safari
    '402c9e27aa09039a1ecc51897f6c2426624c0e34', // 2025-11-02 for 2025-11-01 396982 google     Chrome,Safari
    '6d70a6d5bbfbc5e5974a083cc6da3c1e29abd021', // 2025-11-02 for 2025-11-01 202662 hytron     Chrome
    '91026456749015bcbeb9e2f265ed746bdbdcd6ed', // 2025-11-02 for 2025-11-01 7922   comcast    Chrome,Safari,Edge,Firefox,Opera
    '99637dd8cc4969338f809ff7b9e15986b71d5cb3', // 2025-11-02 for 2025-11-01 396982 google     Chrome
    'a312bf280cad74c81b35129c659900269851715d', // 2025-11-02 for 2025-11-01 396982 google     Chrome,Safari
    'c626fb2d3b1bb93f6ca8c3e9a43f32cccbc1f426', // 2025-11-02 for 2025-11-01 396982 google     Chrome,Safari
    'fe3aaf8e15a7247337745b97adda8f0e7ce8df03', // 2025-11-02 for 2025-11-01 24940  hetzner    Chrome,Safari,Edge,Firefox
    '39bff10160c2268dc5941abca5e346bbe1b08cda', // 2025-11-05 for 2025-11-04 30600  metronet   Overcast
    '3cc81df3374645d8abfa259844428aa602e9e210', // 2025-11-05 for 2025-11-04 24940  hetzner    Chrome,Safari,Edge,Firefox
    '442553039dedd201e0e750ac8fd446b74c19044a', // 2025-11-05 for 2025-11-04 812    rogers     Overcast
    'c6de8def59101c25cda6d023a99558c4610e804d', // 2025-11-05 for 2025-11-04 7018   att        Overcast
    'ea146eb5098e9e27b4822356965bdfe0ac1429cd', // 2025-11-05 for 2025-11-04 812    rogers     Overcast
    '00d099300155e7ecd2555f71b16bb3c2d09002e7', // 2025-11-05 for 2025-11-02 577    bellcan    Overcast
    '241c3e1717177e9005d5642701e682e64281c628', // 2025-11-05 for 2025-11-03 6167   vzbus      Overcast
    '29bc149c6dcaa4d527ca3c8524baa8f5c5ad33d0', // 2025-11-05 for 2025-11-01 812    rogers     Overcast
    '325a25afe3588d3a41098864eea6636b10371d9a', // 2025-11-05 for 2025-11-01 812    rogers     Overcast
    '3d5c2df28ab2c1b5fb20bb3df535ae86432b7ce6', // 2025-11-05 for 2025-11-03 812    rogers     Overcast
    '93f51ee9044fde0a8572f6e9435dd5997806de6a', // 2025-11-05 for 2025-11-02 812    rogers     Overcast
    'c5a0b63ec8b838b8f169aea99a80fe26eb160459', // 2025-11-05 for 2025-11-02 812    rogers     Overcast
    '54b278ee6585ed1b8e215b8f4d63779a54b2b54c', // 2025-11-06 for 2025-11-05 812    rogers     Overcast
    '5dc2ab340eb9359937ec7885015ba8d896975e56', // 2025-11-06 for 2025-11-05 812    rogers     Overcast
    'd79537b2e25cfb71eb3dee3a49889e5f000128d1', // 2025-11-06 for 2025-11-05 812    rogers     Overcast
    'dbc7c7a22fb21abb03945ec8c26ade17fcc9d890', // 2025-11-06 for 2025-11-05 812    rogers     Overcast
    'f619cac77bc8ca779510c60409d5493267f7245e', // 2025-11-06 for 2025-11-05 812    rogers     Overcast
    '8cb261c78dad3efcd48d940c3f5e77f263ea7bbf', // 2025-11-06 for 2025-11-05 3352   telefonica Overcast
    '01b3e6295170048c5cd7b8cf547c969075a389ed', // 2025-11-07 for 2025-11-06 812    rogers     Overcast
    '0cd29ac1619162228d7803687a88073060284d10', // 2025-11-07 for 2025-11-06 25820  it7        Chrome
    '2e72a00adccf985b83df9de368d390da91b89b23', // 2025-11-07 for 2025-11-06 701    verizon    Overcast
    '8b9ce9738c7647199a1240f6c41966ab7ad68243', // 2025-11-07 for 2025-11-06 812    rogers     Overcast
    '9b45aca69b1d61a927ad1dd0d8238ac801cda0c1', // 2025-11-07 for 2025-11-06 25820  it7        Chrome
    'a6da9f1f3aafd46d46dfc8a385397620d2c593c3', // 2025-11-07 for 2025-11-06 25820  it7        Chrome
    'dd0078339e6da6546348c0c954f6f60776bdb494', // 2025-11-07 for 2025-11-06 812    rogers     Overcast
    'e198962f37bc5060f4bd9a8481a18e7047430523', // 2025-11-07 for 2025-11-06 25820  it7        Chrome
    'ecbcfb4f15bff76857bd65bcff5961b712486097', // 2025-11-07 for 2025-11-06 25820  it7        Chrome
    '54112768e3f5823b6eb938c7993bcb4a7d194323', // 2025-11-08 for 2025-11-07 16509  amazon     Chrome
    'a4f08a570d2f21b65a3f332651cc389043206ac8', // 2025-11-08 for 2025-11-07 12119  itv3       Overcast
    'e49a3868aec3927e1914d51c09c27ec13f0e8083', // 2025-11-08 for 2025-11-07 812    rogers     Overcast
    '80a88f03d467b5c3fb915f878fb23c13d82cf8a1', // 2025-11-09 for 2025-11-08 4837   chinauni   Chrome
    '8ece917829ad44ba694a723c9bec628fc8264520', // 2025-11-09 for 2025-11-08 11427  charter    Overcast
    '0c8480fbbd158bce4b29fcc8889c128ee5abb16c', // 2025-11-10 for 2025-11-09 16509  amazon     Chrome
    '97c764577483c41d7b1fd880cfaa33af898f88ec', // 2025-11-10 for 2025-11-09 16509  amazon     Chrome
    '1303a5aea99bbf6aadea082e26cdae4586a5305d', // 2025-11-10 for 2025-11-09 812    rogers     Overcast
    '486d0b1138fbf8633e538a8d2218fb0caea6a00d', // 2025-11-10 for 2025-11-09 812    rogers     Overcast
    '98884dda13bf9e30cb6ce043707d606d6bcf43d1', // 2025-11-10 for 2025-11-09 18403  fpt        Dalvik
    'b483d3d32f245a059398f81919216ea1950f4a73', // 2025-11-10 for 2025-11-09 132817 dzcrd      Chrome
    '83ce17496be6b511df9c5c042348e35b3bf7ad1d', // 2025-11-11 for 2025-11-10 812    rogers     Overcast
    'bc5c94a17370bb4cc09a7576a9f2cdcdded5b945', // 2025-11-11 for 2025-11-10 9009   m247       Chrome
    'd5c27f0f3b2b11915a71bd05b7d591897af2cde3', // 2025-11-11 for 2025-11-10 9009   m247       Chrome
    'dfe9e983a7acd64f65482a018246cf0b05098992', // 2025-11-11 for 2025-11-10 812    rogers     Overcast
    '109d1beeb592d4314ad31c8d5000ad4d064b0a42', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    '2c91f0c49c0e1795e08f75cbf34f471c128872dd', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    '31337704dcecc3999e59bf6c9f6e1be60cf378f2', // 2025-11-12 for 2025-11-11 812    rogers     Overcast
    '94748497c1fc9a916fad5b51710026140b126eba', // 2025-11-12 for 2025-11-11 812    rogers     Overcast
    'f32ecf774bab947b1adb5a07fde6a8107b55eb09', // 2025-11-12 for 2025-11-11 812    rogers     Overcast
    '572e1028f4afefe97ad604225958282492f27699', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    '8a5aedf162d92d8d7439c89b1ea6870f2c4c5965', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    '991ecd570a2d55b489986f0fb124c3c88ecc8de8', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    'e284de463bf218a93031ecc6bc356cd05045909d', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    'f5e9f828393bfb80add6fbb8816634a05b9af012', // 2025-11-12 for 2025-11-11 16509  amazon     Chrome
    '03f09f1673ba592cbe224bce0b0443773c086fd2', // 2025-11-13 for 2025-11-12 62874  web2obj    Chrome
    '0d512f4c886c7045aa077213c8fb0a68a032fd32', // 2025-11-13 for 2025-11-12 16509  amazon     Chrome
    '26208b6ae99780ba1a8d7c403b988abd92621de8', // 2025-11-13 for 2025-11-12 812    rogers     Overcast
    'c53a1ac8fa0f79764c016bdb725bf8cab51c25db', // 2025-11-13 for 2025-11-12 812    rogers     Overcast
    'cf9657f886e0a050be8215e69d4bcbde752a65c0', // 2025-11-13 for 2025-11-12 12876  scaleway   MPlayer, Windows Media Player
    '4c4f0fb17f89fbf2fb69b2be8ef9c0030fa1753c', // 2025-11-14 for 2025-11-13 812    rogers     Overcast
    '7cb4d07418e059efab22f05002e96ce6b4f635e2', // 2025-11-14 for 2025-11-13 812    rogers     Overcast
    '31080a7abab9047e56ee06be96b98b8780beff83', // 2025-11-15 for 2025-11-14 212238 datacamp   Chrome
    '745da2ead0ca8146cb2e561d970b4d695afd48ae', // 2025-11-16 for 2025-11-15 13335  cloudflare Chrome
    '239777f4527a31a5c21087cef90ba41b466d42cf', // 2025-11-18 for 2025-11-17 16509  amazon     Chrome
    'd9df76bd6bd0c45e185ddb7bee18e2af3f2f6c04', // 2025-11-18 for 2025-11-17 16509  amazon     Chrome
    'ae622ff3f5aaed93c4c14aa18c477d7a1f10d130', // 2025-11-18 for 2025-11-17 212238 datacamp   Chrome
    '3995b9d85cc005f77372d33d027a1b45861059ab', // 2025-11-19 for 2025-11-18 3352   telefonica Overcast
    '9ae7320d4429af77566b2088f11afbed91d071d5', // 2025-11-19 for 2025-11-18 16509  amazon     Chrome
    'd28da9aff1011e3d12202dd6e83ed5d2006f13cc', // 2025-11-19 for 2025-11-18 16509  amazon     Chrome
    '14b92055924ca372fb04c94b052acf504132809b', // 2025-11-20 for 2025-11-19 14618  amazon     Chrome
    '8726a14f3308d3f3cc4bbce289b08abb57ed653b', // 2025-11-20 for 2025-11-19 13335  cloudflare Chrome
    'd35a967c93b3596be148f1803b246fb5538214c6', // 2025-11-20 for 2025-11-19 12479  orange     Overcast
    'eedd2f9af3978baa73acb59a5c404b53e56fc63e', // 2025-11-20 for 2025-11-19 396982 google     Storytel
    '251249e0e4150bc54003d258fc13b20646b5288a', // 2025-11-22 for 2025-11-21 48090  dmzhost    Firefox
    'd3af17836ac94953b033f9e82001a2f343828b3a', // 2025-11-23 for 2025-11-22 7545   tpg        Overcast
    'fcd523c1e93e1292807ce9a9a2965ce74c372a06', // 2025-11-23 for 2025-11-22 7545   tpg        Overcast
    '262191ebfe7487d9bb6b084ffd47af3d34346d30', // 2025-11-24 for 2025-11-23 142125 capti      Overcast
    '8fd7e80eec1b564caa8c8ae8dcc7b9d14bf01f90', // 2025-11-24 for 2025-11-23 137409 gsl        Overcast
    'c01570708935959bea8d17fc0367d70c5ecefc08', // 2025-11-25 for 2025-11-24 7545   tpg        Overcast
    'dc9590518199ba17630e1c0b5eead5ba4161dfe0', // 2025-11-25 for 2025-11-24 137409 gsl        Overcast
    '3308a56a9e02f9aec00957bf93e3eb18ed336b9b', // 2025-11-26 for 2025-11-25 812    rogers     Overcast
    '50b4b15e5d5b9ad6dea564ff9af1d401aa591a19', // 2025-11-26 for 2025-11-25 396982 google     Storytel
    '957a00e8f65fadbee02fdc74ac75c9e2882c59a2', // 2025-11-26 for 2025-11-25 812    rogers     Overcast
    'e5bdfeca1e3418a8426d63c1656d50609cfe518c', // 2025-11-26 for 2025-11-25 812    rogers     Overcast
    'fdb339276e627b4b64acc1d88e5bf80f8434adbd', // 2025-11-26 for 2025-11-25 28573  claro      Overcast
    '130da9fc2f59251d1099810353341079752c2900', // 2025-11-27 for 2025-11-26 931    hyonix     Chrome,Edge
    '7a92e26c7f0cbbc6114e674896368e870cad6e28', // 2025-11-27 for 2025-11-26 132203 tencent    Chrome,Safari,Edge,Firefox,Google Podcasts
    'a019e0da47c5d5b2aab22593b162fc8eda31e7ed', // 2025-11-27 for 2025-11-26 137409 gsl        Firefox
    'a3c8685716597956d0a1fab0e0eddde35f5628b6', // 2025-11-27 for 2025-11-26 812    rogers     Overcast
    '14401effc9138387d032813a861218a6fb571ce4', // 2025-11-28 for 2025-11-27 33425  coreweave  Mozilla/5.0 (compatible; V/1.0)
    '3ce7002ff35ff798627cd2b6e72105bc6d900703', // 2025-11-28 for 2025-11-27 33425  coreweave  Mozilla/5.0 (compatible; V/1.0)
    '928ae3f54ac4dba7b90a8834e286d2a1559cbea9', // 2025-11-28 for 2025-11-27 33425  coreweave  Mozilla/5.0 (compatible; V/1.0)
    'b93a274b50849655002cb324608f5da9b1738184', // 2025-11-28 for 2025-11-27 33425  coreweave  Mozilla/5.0 (compatible; V/1.0)
    'bea7c969885f217462b612769ade259ac9dc090a', // 2025-11-28 for 2025-11-27 33425  coreweave  Mozilla/5.0 (compatible; V/1.0)
    'ff5ddebd318f6b7c6c756f161eca586d3e583638', // 2025-11-28 for 2025-11-27 33425  coreweave  Mozilla/5.0 (compatible; V/1.0)
    '5f9f65d90dddbe3148936fa090f438be00129897', // 2025-11-28 for 2025-11-27 137409 gsl        Overcast
    'c8d43cefb0c7cbcdfff4772e299441c2adfd08ec', // 2025-11-28 for 2025-11-27 812    rogers     Overcast
    'f068b46d977691bc25b923739895f14b690e3c9b', // 2025-11-28 for 2025-11-27 142125 capti      Overcast
    '4b910e5aa623ab46ae6a64923a196e7b3fd832ce', // 2025-11-29 for 2025-11-28 4713   docomo     Chrome
    'affc2652097ddb641731bae94b3bee621dec88cf', // 2025-11-30 for 2025-11-29 812    rogers     Overcast
    '758f87aab95732a9bd7c0fb69facce5f6abaa91e', // 2025-12-01 for 2025-11-30 812    rogers     Overcast
    '39df19da3ce608e6c5ef496b489738d520714543', // 2025-12-02 for 2025-12-01 6167   verizon    Overcast
    '76fc5e3c62d4d406b49ecc97248302ea5459352d', // 2025-12-02 for 2025-12-01 212238 datacamp   Chrome
    'e241555d5ba98fb9545e215523a1f3e0fdd4f127', // 2025-12-02 for 2025-12-01 30600  metronet   Overcast
    'fa63872fc57d794b7249767c4c5f2b1ecebf6173', // 2025-12-02 for 2025-12-01 3352   telefonica Overcast
    '2703e00f5fe808d6a6206dc22db6efc214beebd5', // 2025-12-03 for 2025-12-02 57269  digispain  Overcast
    '9978c2a27ee141b9240ba5f4922c92a43edb6343', // 2025-12-03 for 2025-12-02 7922   comcast    Overcast
    'fb8667ae5695a51fbe2d8d7d68762a8058422532', // 2025-12-03 for 2025-12-02 12119  itv3       Overcast
    'd5d958d04449f1c55f574162cb5489f9589165dc', // 2025-12-03 for 2025-12-02 137409 gsl        Firefox, Safari, Podcast Addict, stagefright
    '686ea059441592dd280628f1a1485769cca3f7c3', // 2025-12-04 for 2025-12-03 7922   comcast    Overcast
    '77ff6109958918afd0d64efe1279aace1cbbae6a', // 2025-12-04 for 2025-12-03 12479  orange     Overcast
    '97b66f73ee04089c87234c72c82590bce3881a66', // 2025-12-04 for 2025-12-03 136787 packethub  Overcast
    'a45f1cc2c2dd1af85607000c18da89aa0c44f203', // 2025-12-04 for 2025-12-03 4812   chinatelecom Firefox
    'b1e9780e3591310b55c76a811312d6c5c15da296', // 2025-12-04 for 2025-12-03 9299   philippine Podurama
    'c5bbd13c52a17f4c1f67850c653ebd8b694617ba', // 2025-12-04 for 2025-12-03 48090  dmzhost    Firefox
    'b715605af60070cc40d82bb19b3274f71f5e7a59', // 2025-12-05 for 2025-12-04 16509  amazon     Chrome
    '1ee1b2aa3b8d64efe15e53be2efff7da3236d391', // 2025-12-06 for 2025-12-05 16509  amazon     Chrome
    'a332cbc244ac45016020e171f73d5fe287283450', // 2025-12-06 for 2025-12-05 16509  amazon     Chrome
    '5398eb8adac2422ca7767abbb1295d16678bc61f', // 2025-12-07 for 2025-12-06 58065  packet     Chrome, Firefox
    '55dade2ad5ecc7069efb6a63409611ccc7d7813f', // 2025-12-08 for 2025-12-07 803    sasktel    Firefox
    'b5cbf4655cbde3b1e2d5cb55409a3b3473199c5b', // 2025-12-09 for 2025-12-08 141039 packethub  Overcast
    '50b6824775f84f9922e04827f739592ebf321e73', // 2025-12-10 for 2025-12-09 141039 packethub  Overcast
    '6d82a3fedf63363b27d9647858b43b13498a74a9', // 2025-12-10 for 2025-12-09 53850  gorilla    Chrome
    '8f325e94eb4880753526c8724f50eae5d9628752', // 2025-12-10 for 2025-12-09 16509  amazon     Chrome
    'ee0302cd473b235dbfcca4a42dda66856760c644', // 2025-12-10 for 2025-12-09 141039 packethub  Overcast
    '7c54589378df3adc8bf5b1d661d513174cf51de9', // 2025-12-11 for 2025-12-10 11351  charter    Chrome
    'cf3112fe57a843c46e728a5ddbe2d5089951fd35', // 2025-12-11 for 2025-12-10 45090  tencent    Chrome, Firefox, Edge, Safari
    '8668d7a3b43fa110eade86a3360b6df56094955b', // 2025-12-13 for 2025-12-12 48090  techoff    Firefox
    'c0c3813ce46dc86e5903d419b3be8345a6698516', // 2025-12-13 for 2025-12-12 395965 carrytel   Chrome
    '236f05b2102ab54b9b7e5675ba5092e5f217501e', // 2025-12-16 for 2025-12-15 7018   att        Overcast
    '7ccc558874175988e511afde0ea5ba4668845862', // 2025-12-16 for 2025-12-15 812    rogers     Overcast
    'd366c427875f90e64cfb16d5a61981a47832ed6a', // 2025-12-16 for 2025-12-15 812    rogers     Overcast
    'faff1fe55396bb4a3f4646845d8d1b860d7665fa', // 2025-12-16 for 2025-12-15 3320   telekom    Overcast
    '7257f838209fb68d70e1416123be77939ce5e82e', // 2025-12-17 for 2025-12-16 812    rogers     Overcast
    '970a932a73589af8fdccabae89e5d6ec05ee2411', // 2025-12-17 for 2025-12-16 812    rogers     Overcast
    'a3d5c705fd8a658c29dffc9a0a73088bfb31e976', // 2025-12-17 for 2025-12-16 812    rogers     Overcast
    'be184ea32738ff68930a08a437146b6811c6d109', // 2025-12-17 for 2025-12-16 812    rogers     Overcast
    'e57239eb5a9731c9729880787c3878188548ad5b', // 2025-12-17 for 2025-12-16 812    rogers     Overcast
    'eee8bad0865d3740d9ff7d76c38ece95e6752b17', // 2025-12-17 for 2025-12-16 812    rogers     Overcast
    '7b135c897236a039f4f5d0b0cfe5c69dffb97fa3', // 2025-12-17 for 2025-12-16 136787 packethub  Overcast
    '06509fa1b0ad4dcc6ece1fd5ee11ea3c14c7bfa9', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    '69a25c78acf8a89147b94c2fea18831b7394e932', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    '73238592035cd081c6f42e70aec59bc21591f9f2', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    '74bceb64e32d15ff244216cd85f2b17beadc8892', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    'd0324308a0cbfd944cae0ecd53443d3478aa1047', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    'e5f4fd09355da80bdd45e68df6274e37aaa66dc1', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    'ebfe7d1ba3f3aee90178881eebd4c3541219a047', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome
    'c74e4942c52b56214ab307a94c599a8e2ba02b15', // 2025-12-18 for 2025-12-17 396982 google     Safari, Chrome, feedparser/6.0.11 +https://github.com/kurtmckee/feedparser/
    '4a1a5328c28f04a1297502df016ba28b10f23155', // 2025-12-18 for 2025-12-17 812    rogers     Overcast
    '4c411f183456460e6ebf166144430d674560407a', // 2025-12-18 for 2025-12-17 812    rogers     Overcast
    'be579bf37339f127f71a236be73026ce9ef1b4d9', // 2025-12-18 for 2025-12-17 136787 packethub  Overcast
    'ab1a376685d5be76db10d2440e65e2fdb1a5fb14', // 2025-12-18 for 2025-12-17 7018   att        Chrome, Safari, Edge
    '59439b110921e0a4dc1c7e8085cde7c626659528', // 2025-12-19 for 2025-12-18 701    verizon    Overcast
    '946609890b912f71cdb0d3f9c9716e1c6e57d3eb', // 2025-12-19 for 2025-12-18 701    verizon    Overcast
    'd6f7d90305749ba2ee83683c6a48fb810299f338', // 2025-12-19 for 2025-12-18 812    rogers     Overcast
    'a890565ec59220220026f4e092afe05201c95d83', // 2025-12-19 for 2025-12-18 16509  amazon     Chrome
    '0da080c7fca448d9848d1a33a9df88efac8fa7c6', // 2025-12-20 for 2025-12-19 7922   comcast    node
    '39b8478b4aca67ab2a72b31be123f44cc37dd185', // 2025-12-20 for 2025-12-19 812    rogers     Overcast
    '7aa0102ea37ea7806d7f846aa5017f82795c0133', // 2025-12-20 for 2025-12-19 812    rogers     Overcast
    'd2e5baefd78214b33c6cb945198f795b257232e7', // 2025-12-20 for 2025-12-19 812    rogers     Overcast
    'e75e4c4128e0624579e3a84c8ad682ea6162ea29', // 2025-12-20 for 2025-12-19 812    rogers     Overcast
    '3c5386a16e2cce26d0d7b23e3b16a9c7af85f5d8', // 2025-12-20 for 2025-12-19 577    bellcan    Overcast
    '018d6bf6cd0e4683de78d435a161c8c2e5c89310', // 2025-12-21 for 2025-12-20 14618  amazon     Chrome
    '0c4a2dab197492741b90a7ff25a2eecedce87acc', // 2025-12-21 for 2025-12-20 14618  amazon     Chrome
    'c0594373423ac15f264237f6d9b2bc9d261a59c0', // 2025-12-21 for 2025-12-20 14618  amazon     Chrome
    'cd49a7007b115760a3c1059a374c801619fd699a', // 2025-12-21 for 2025-12-20 14618  amazon     Chrome
    'dac6f43062faba6923c7d502987a263f8e94a966', // 2025-12-21 for 2025-12-20 14618  amazon     Chrome
    '076d2f532523d54495c1db694e1b5ccb68c382b1', // 2025-12-21 for 2025-12-20 141039 packethub  Overcast
    'a88758e87fe2a6d4dd57ee80d4e203bcfe72bbf0', // 2025-12-21 for 2025-12-20 26599  telefonica Overcast
    'f5734ed3cb316e6b13854f477ce8135848dd159d', // 2025-12-21 for 2025-12-20 812    rogers     Overcast
    '30ae21febe928f417c82e7354db3ce37487244f2', // 2025-12-22 for 2025-12-21 26599  telefonica Overcast
    '973ae5d59878393d15c22918dacff2af89f5d606', // 2025-12-22 for 2025-12-21 33915  vodafone   Overcast
    'c6870bff35698fff7326783308b00a35462798d0', // 2025-12-22 for 2025-12-21 33915  vodafone   Overcast
    'e476320fdbcfb5a7134f9d3d2dfca07bed7172d5', // 2025-12-22 for 2025-12-21 812    rogers     Overcast
    'e76387da2432d71872c60afbb33f574f7834f7c2', // 2025-12-22 for 2025-12-21 812    rogers     Overcast
    'f08547159f6a248c50e1813c109ae1eefce45068', // 2025-12-22 for 2025-12-21 812    rogers     Overcast
    '5138d288a2712a68a18689db1d2bee9ba4db296f', // 2025-12-23 for 2025-12-22 812    rogers     Overcast
    'bb3a0792b826da7209b5cdd30270f9bfc0055df0', // 2025-12-23 for 2025-12-22 812    rogers     Overcast
    '6f0bc0558e3eecbc3118f058942842febe783dd7', // 2025-12-23 for 2025-12-22 28573  claro      Overcast
    '230c8b3986b9b65cd03a2ba55a6c2b629e0d2014', // 2025-12-24 for 2025-12-23 812    rogers     Overcast
    '294e063b84af83399acee4a0168e0d9a8faffb68', // 2025-12-24 for 2025-12-23 812    rogers     Overcast
    '3ea53afd9ccde4442b1e2ee0c688b98a6aae974b', // 2025-12-24 for 2025-12-23 10796  charter    Overcast
    '6354fc13fe4cdfa04e967e5a321b5fb9b344702f', // 2025-12-24 for 2025-12-23 33915  vodafone   Overcast
    '9d42d8d3809b86bcd46f6f599319f866d799dd7a', // 2025-12-24 for 2025-12-23 33915  vodafone   Overcast
    'b068f5610b4e29ce7007c8d3071d7130bd28d595', // 2025-12-24 for 2025-12-23 5089   virgin     Overcast
    '825689c11e627f1c55f89702fa8fc089e1ee8749', // 2025-12-24 for 2025-12-23 16509  amazon     Chrome
    '9dd5fba0062fa2d498d1b06aad72feb604f6d0ea', // 2025-12-24 for 2025-12-23 16509  amazon     Chrome
    'ae8827467191b4a6429ccd0b2ba47d02b377d638', // 2025-12-24 for 2025-12-23 48090  dmzhost    Firefox
    '3dc134e4c7104a481f42d9efd5ca922dba455aa2', // 2025-12-25 for 2025-12-24 812    rogers     Overcast
    '48d14f2608532758b3cfc93f04df93f7b5ef9326', // 2025-12-25 for 2025-12-24 812    rogers     Overcast
    '8a5123d1ea0b82a1cf7fa816df39cb7c60554790', // 2025-12-25 for 2025-12-24 812    rogers     Overcast
    '56fa305488e494a220dbf991db98482cb9fcbc70', // 2025-12-25 for 2025-12-24 19881  valley     Overcast
    'e215933d7e3b3d18909b02bb7368ad03cad08dc7', // 2025-12-25 for 2025-12-24 7018   att        Overcast
    'fd3dc0702b15f9d2ae4e03a0ee647e84d727d367', // 2025-12-25 for 2025-12-24 6167   verizon    Overcast
    '2de5915386d7bbbb1f0fcd4779fed5bd4b844655', // 2025-12-26 for 2025-12-25 19881  valley     Overcast
    '3a298b08cb9c11ab6690342d6cfec63bb2f2eac8', // 2025-12-26 for 2025-12-25 14593  starlink   iCatcher
    '58c1389bd140bef66efd11af83b5e19c39e836f8', // 2025-12-26 for 2025-12-25 812    rogers     Overcast
    '150a25beccd674c131168db1babe7e46c03ed127', // 2025-12-27 for 2025-12-26 812    rogers     Overcast
    '85ddaf449f6646309ab7f88b8aac16f429c9d2ea', // 2025-12-27 for 2025-12-26 812    rogers     Overcast
    'd54b847cc9dc9015b749eee72c8d17f3dfc89502', // 2025-12-27 for 2025-12-26 812    rogers     Overcast
    'f0a61e3f88105f4df642af10bc4066d846a9191b', // 2025-12-27 for 2025-12-26 6167   verizon    Overcast
    '61950b74bc8280fa6739f09b0ee37dcbac6f30fb', // 2025-12-27 for 2025-12-26 7018   att        Overcast
    '20756d1acf6de0cc032a014ffa81ce07241c7a9e', // 2025-12-28 for 2025-12-27 701    verizon    Overcast
    '3406c4b86d0f9fe13ef5b345d8d9e0d0a6520177', // 2025-12-28 for 2025-12-27 701    verizon    Overcast
    '6a892b6cbc6090a0ff80d824bfee223d4a537bb2', // 2025-12-28 for 2025-12-27 141039 packethub  Overcast
    '83c8003cda7d33fc083579e835e95710c7daa2e7', // 2025-12-28 for 2025-12-27 812    rogers     Overcast
    'bd7c747ca077df47c576e96d82aeee2168678b7a', // 2025-12-28 for 2025-12-27 7922   comcast    Overcast
    '308af7305743f2f19411120dfd26ad1a0afbfd91', // 2025-12-29 for 2025-12-28 701    verizon    Overcast
    'a16141acf2fac24cfe8bef9018c9b6fafc4f5f8b', // 2025-12-29 for 2025-12-28 812    rogers     Overcast
    'e720a66517c0660884f5c4e9801f94bbf0a0860b', // 2025-12-29 for 2025-12-28 812    rogers     Overcast
    'f004e0148076a09344ab4cf7d6f8bdd032171edb', // 2025-12-29 for 2025-12-28 9009   m247       Chrome, Edge
    '713de35dacdc093af3115ca99b9dcb5e7a74b55a', // 2025-12-30 for 2025-12-29 46887  crowncastle Overcast
    '79faf594ddb4ac0c691fa4f82eb85a338c889df1', // 2025-12-30 for 2025-12-29 6167   verizon    Overcast
    '88e56e10bb9da07d36787ad459c27a781cd7889b', // 2025-12-30 for 2025-12-29 136787 packethub  Overcast
    'b89d4b35862d6af9379a0fe2c652479d5e4a4eb9', // 2025-12-30 for 2025-12-29 812    rogers     Overcast
    '4a5d24ae5c32e2dac656bbaa0cd69e98a742388d', // 2025-12-31 for 2025-12-30 812    rogers     Overcast
    '6146abda8c80d70cb38313109e2483666d7c7e6f', // 2025-12-31 for 2025-12-30 812    rogers     Overcast
    '6701dc5625150b60be7fdd9de28a8958c3bd947a', // 2025-12-31 for 2025-12-30 812    rogers     Overcast
    'dde528417dd5e74299edc37080deceba98df7b34', // 2025-12-31 for 2025-12-30 812    rogers     Overcast
    'eaabd23f6d4af9b3c8a849e32a9745515505925f', // 2025-12-31 for 2025-12-30 812    rogers     Overcast
    '4a7e626cf47e12c29b21b5d220082caf4b13bf14', // 2026-01-01 for 2025-12-31 812    rogers     Overcast
    '01cba7d61c7b1fd27e4f361d0e6d3a9279534290', // 2026-01-02 for 2026-01-01 141039 packethub  Overcast
    '617826d2f191c91bb9f8963f7e432223c3793e2b', // 2026-01-02 for 2026-01-01 701    verizon    Overcast
    'a96fa6893f5ea2604daf24beed94c29229cfca24', // 2026-01-02 for 2026-01-01 577    bellcan    Overcast
    'f172bb4e08696bbdcceea0dc791714015c31f988', // 2026-01-02 for 2026-01-01 5089   virgin     Overcast
    'f8998dc2470df52455093e9f6f0d8bf0f7ac707e', // 2026-01-02 for 2026-01-01 812    rogers     Overcast
    '0dce4faf6d27d9c4e2a89fd9b11784df530c5b7d', // 2026-01-03 for 2026-01-02 701    verizon    Overcast
    '84cf7c1cc68cf0e381674e8ae0e7fbd00865741a', // 2026-01-03 for 2026-01-02 199218 proton     Overcast, CastBox
    'cfc915db13ffb5d447e3ddcc4bb8e694435e12c9', // 2026-01-03 for 2026-01-02 577    bellcan    Chrome
    'e80d5d9e045cb57b27517e08cc7bc73f3090d037', // 2026-01-03 for 2026-01-02 812    rogers     Overcast
    '2460f355d34559caad50e48a8409c7ca2e83a4ac', // 2026-01-04 for 2026-01-03 812    rogers     Overcast
    '28f3821af5012fca9da256fe900732c91732ba8f', // 2026-01-04 for 2026-01-03 62240  clouvider  Chrome
    '66943f9487911434a9fbcb5de2b6ac6cb0e5402d', // 2026-01-04 for 2026-01-03 14638  liberty    Overcast
    '8c65805f52db3ca4e5597befe98a1dcfb7f4a8d9', // 2026-01-04 for 2026-01-03 141039 packethub  Overcast
    '8e7c554117a91cb529d44a4cd9e251f7e48de173', // 2026-01-04 for 2026-01-03 29580  a1bulgaria Overcast
    '015ed4ba190b9ab892e6db7d89486f6788d977df', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '10744986191785b186c026bf6a8343445dff345a', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '18a8290e19b3ac514dc75230d925318597195b2c', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '1bf60d00b144a89850964c2ece2cc57cba092e01', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '31f4ed5975826d557f85e810d1dd3e2d44a2a7f6', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '3adc46a902836fdf5019f54f64ddf0deb3790b73', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '555146195e1158bfa2d6cb5775d66016b7db30c1', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '573168815c866247698b188d1aa00d0ce81dacd6', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '6056edc674efd400304983536f8d684bfc61f79a', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '6440cbafe3c49f026d0b1fa8ac379e0329ab686e', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '6dcfbc30d0906547e7becf74270f4a7ccee5fe22', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '6f9209e9a5d245c2e601c3f9490ae1a988f76497', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '7ebabaa1a33f4f3afe82577b5a3a566ddfbe7f75', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '833892c5d81bf4ae537055fe50b0c30067e97f6b', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '84696259bdf679b969e53257452426b1b730cd13', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '8aeb1cf60d463925defaf31a415df0a27be8d495', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '8d3c471b795c712fa9625ad70d1ebc1d77c94f95', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    'aa6ec1490785e128ea9c3605b334f71fef626210', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    'b38f4c232855d14ed16546ff7c616d03eea1cbaa', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    'd22b30f507ca46915153d6cc2f127d23465564ab', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    'd25b1d10931af24b8e668c5ad7c2c9bb2b4ffd78', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    'fab560e569ebad185e4505f3a4f314686b146a97', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    'fc5ef739a3b8a7fb81decffc3797d28f8349bae2', // 2026-01-06 for 2026-01-05 2907   sinet      Chrome, Safari, Firefox
    '6dc94d54441e7a956f2112a539d45081eacaa3ae', // 2026-01-06 for 2026-01-05 136787 packethub  Overcast
    '2a3f7c346b84f1f903c6ccbad92a94caed6ebdd2', // 2026-01-07 for 2026-01-06 141039 packethub  Overcast
    '8d9d007966e729f740cb64e5478e19341ac7ecdf', // 2026-01-07 for 2026-01-06 16509  amazon     Audacy Creator Lab Hosting/1.0
    '1da5bc256dbcff0882bb5f82a5c405358ffad226', // 2026-01-08 for 2026-01-07 45102  alibaba    Chrome
    '063eba0bbe9d0963e10648fe8be8b74fcd4c4359', // 2026-01-11 for 2026-01-10 45102  alibaba    Chrome
    'bf77e9d97f47aa7ecec5ab7fdf48206b2f0f2376', // 2026-01-11 for 2026-01-10 396982 google     Chrome, Safari, Firefox, Edge
    'c7e464985d69e73bb8fc2b4fc7c4c79456e9f2ed', // 2026-01-11 for 2026-01-10 30600  metronet   Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    'da26df1c478aa602719f1f729555a0767cb1fa03', // 2026-01-11 for 2026-01-10 30600  metronet   Overcast
    '512e4eb3598ba51492dbb982a842498c4a1597e3', // 2026-01-12 for 2026-01-11 396982 google     Chrome, Safari, Firefox, Edge
    'd25ce37fa5f9db2d1469fc37e34b2df733118f75', // 2026-01-12 for 2026-01-11 396982 google     Chrome, Safari, Firefox, Edge
    'd36e406f7d3fc711380b1ef74b94fc51cb030513', // 2026-01-12 for 2026-01-11 396982 google     Chrome, Safari, Firefox, Edge
    'e06a47e9d094a7f446c5e4117deb378bebad48f5', // 2026-01-12 for 2026-01-11 396982 google     Chrome, Safari, Firefox, Edge
    'f3b8f32ce0e20d5080063388d046bcd7ca6bf5d4', // 2026-01-12 for 2026-01-11 44050  petersburg Firefox
    '31a49df551f386da4020af0e4efdb209d46c344e', // 2026-01-13 for 2026-01-12 396982 google     Chrome, Safari, Firefox, Edge
    'bab54812d0665d6a74ba42777c95a027af6fada9', // 2026-01-13 for 2026-01-12 13335  cloudflare Chrome
    'c1abc720d39fdfbe1cc103ffe452c51795651811', // 2026-01-13 for 2026-01-12 396982 google     Chrome, Safari, Firefox, Edge
    'dfd58ddaf850aed7a4c22a5a92f0efe61ba6da3c', // 2026-01-13 for 2026-01-12 396982 google     Chrome, Safari, Firefox, Edge
    'e385079215cf6e934e950c7e23b5765526468d51', // 2026-01-13 for 2026-01-12 396982 google     Chrome, Safari, Firefox, Edge
    '4cd6b76ee6f8721fc7796858fcf932dd0e741d93', // 2026-01-14 for 2026-01-13 14618  amazon     Safari
    '530b1f3a38861516232d5e25a7f7a6a5e19920cb', // 2026-01-14 for 2026-01-13 14618  amazon     Safari
    'a3a523d0f1e7381dd2d760f5fd405d01956f7108', // 2026-01-14 for 2026-01-13 14618  amazon     Safari
    '772a378f536b6fe21db7d5fc261e3efd5631305b', // 2026-01-14 for 2026-01-13 141039 packethub  Overcast
    'b0974697e73cae16a206e104af1804c786197d3f', // 2026-01-14 for 2026-01-13 20115  charter    Overcast
    '0a129011e63760dee52ca476204fd5ab3fa660f2', // 2026-01-15 for 2026-01-14 4837   chinauni   Chrome
    'c26b7e4acd9d21905ebf79b16e400d834d6a7f88', // 2026-01-18 for 2026-01-17 53850  gorilla    Chrome
    'cf77659ab7e7a8ef4ba82ccc976c46bf897e6db5', // 2026-01-18 for 2026-01-17 141039 packethub  Overcast
    'd111aef9de34722c51c92c3d40427346fcaf2119', // 2026-01-18 for 2026-01-17 7922   comcast    Overcast
    '1e5b5acd69aa63826f4c738497cc003b0c3eb83e', // 2026-01-19 for 2026-01-18 7922   comcast    Overcast
    '33900d722296e267682fd2a33deb4eeb8fd1a796', // 2026-01-19 for 2026-01-18 7922   comcast    Overcast
    'a23be086037967361bdd7417c02009d2bbf41bd8', // 2026-01-19 for 2026-01-18 35819  etihad     Overcast
    'c2181fdc4934318ed12e53f833503bf8fd190191', // 2026-01-19 for 2026-01-18 399898 conexon    Overcast
    '8dcf107607e4bf91253d832cc68bcbfc07ba19bd', // 2026-01-19 for 2026-01-18 1136   kpn        Firefox
    '91c5363b65b8648cb04a8dbfc131ee59bd6eb347', // 2026-01-19 for 2026-01-18 396982 google     Chrome, Safari, Firefox, Edge
    '1076e1f193dff931c9731b86a311eb0cbb3b1b22', // 2026-01-20 for 2026-01-19 141039 packethub  Overcast
    '30eff86537e27584e99e4635fd13b11a828840df', // 2026-01-20 for 2026-01-19 35819  etihad     Overcast
    '37d717d4e9a3e082274e56d8181a512c5077bdb0', // 2026-01-20 for 2026-01-19 396982 google     Chrome, Safari, Firefox, Edge
    '86f0d4bacaa620c90fc4ed0c2a14a651e579908f', // 2026-01-20 for 2026-01-19 136787 packethub  Overcast
    '800a9a9f9ad900995305a91198aad9122b45390d', // 2026-01-21 for 2026-01-20 136787 packethub  Overcast
    'f5a8c99effaef725ee6c225f6f1d6b2d2e4a6dcd', // 2026-01-22 for 2026-01-21 136787 packethub  Overcast
    '8097882f1463fbe2508df5c0604656c387dfac4a', // 2026-01-24 for 2026-01-23 7922   comcast    Overcast
    '0db708f26067bac3746d32677e2d76a75d7113d7', // 2026-01-25 for 2026-01-24 3269   italia     podcast-downloader
    'e45163870b0d39c85135cdb07f70d449ef4c8ac8', // 2026-01-25 for 2026-01-24 7922   comcast    Overcast
    'ba89aae6025e895b6d7f64b895b387182ea74d59', // 2026-01-26 for 2026-01-25 136787 packethub  Overcast
    '4764b753812d4b77426f98258fb6348761da8954', // 2026-01-27 for 2026-01-26 35819  etihad     Overcast
    'a43c6374e4978f9fb0ff122cb893fd7e7c0f5a3b', // 2026-01-28 for 2026-01-27 136787 packethub  Overcast
    'ae92fe8db94910f4305686003e6468688ce995e8', // 2026-01-28 for 2026-01-27 136787 packethub  Overcast
    'af622668cd5f11d1acd9f8f1076cf40cea8278c5', // 2026-01-28 for 2026-01-27 35819  etihad     Overcast
    '420af5889dcf32ef3e2f3f402b4401e7ff0316ec', // 2026-01-29 for 2026-01-28 7922   comcast    Scott's Podcast Player
    'd724233d2875def57b07035098d643b65c0d36b9', // 2026-01-29 for 2026-01-28 35819  etihad     Overcast
    '93481f7c30f43ec9c0722d64a6de367c60a04002', // 2026-01-30 for 2026-01-29 35819  etihad     Overcast
    '0e21c83ac4c69d573c7debc7ceb78b11a2dc4fca', // 2026-01-31 for 2026-01-30 35819  etihad     Overcast
    '244b76f09e81bf3f9dff0297ffcfa7470dde6815', // 2026-01-31 for 2026-01-30 15704  xtra       Overcast
    'a71693b53415216392d9070c4dd83b9e8e6b7e78', // 2026-01-31 for 2026-01-30 24940  hetzner    Chrome
    'ddde53a4f7ad69c762523f0a02256a0c086511d7', // 2026-01-31 for 2026-01-30 15704  xtra       Overcast
    '244b76f09e81bf3f9dff0297ffcfa7470dde6815', // 2026-02-01 for 2026-01-31 15704  xtra       Overcast
    '1b454eb0cdc9a3e960e5312865d929d74161e1ee', // 2026-02-02 for 2026-02-01 60068  datacamp   Overcast
    '4258e44df2eda07c6270282a6d5c36dbcaeead7a', // 2026-02-02 for 2026-02-01 29580  a1bulg     Overcast
    '85d3d6fcdc8a2c0b61616c72ce9f4bc14ae1e7db', // 2026-02-02 for 2026-02-01 15704  xtra       Overcast
    'e2e9ca9fc34611590b4d2516e1d0b3e04d049a11', // 2026-02-02 for 2026-02-01 7018   att        Overcast
    '61ac78181c228f1d73a63a36638244e97a7d0c39', // 2026-02-03 for 2026-02-02 7018   att        Overcast
    'b6a0ce2a145dbc87214138914c55241b335475ef', // 2026-02-03 for 2026-02-02 136787 packethub  Overcast
    '133c9294cb2fbe2b08f61bebfe9d3cea49492eb2', // 2026-02-04 for 2026-02-03 397303 welink     Overcast
    '6b8df880c447c5b9825e6447912473070ff9c18a', // 2026-02-04 for 2026-02-03 16509  amazon     Chrome
    'c28cd91fb1fb9f418981b0cde6c8299cbcd79bd7', // 2026-02-04 for 2026-02-03 16509  amazon     Chrome
    '8dca6f12be0081a34dd782825a2f361b31793c44', // 2026-02-04 for 2026-02-03 16509  amazon     Chrome
    'bfd6629e203ca66823bdee2838ab4ab8052c1769', // 2026-02-04 for 2026-02-03 5089   virgin     Overcast
    'e1ebf8e346f5b74d84343d8cfb00a6a58ab7e663', // 2026-02-04 for 2026-02-03 19151  bbone      Overcast
    '9e5a9e5a3e88a7187dd33a49fa131946ad15aebd', // 2026-02-05 for 2026-02-04 16509  amazon     Apple Podcasts, Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '25b8bebb9a5206cc9dba43809fe1e03fa33d9138', // 2026-02-06 for 2026-02-05 6614   uscell     Overcast
    '2711a92a8070a9a94fb0001f0e4662329decd934', // 2026-02-06 for 2026-02-05 9009   m247       Chrome, Edge
    '5397ff231fb1aea9bc8259c9a6be5252fb500e7f', // 2026-02-06 for 2026-02-05 207847 cloudblast Chrome
    '772bbfaa519273923833da8b6519e7466f52b572', // 2026-02-06 for 2026-02-05 24940  hetzner    Chrome
    '875c2054f5fe55d29d3016714506487e07b5a5b6', // 2026-02-06 for 2026-02-05 24940  hetzner    Chrome
    'cd62a6928b6cdc11b1ac777b97a1d813f9ee6e75', // 2026-02-06 for 2026-02-05 24940  hetzner    Chrome
    'db003b1089bc15a9cd2510a83e0164faa0576497', // 2026-02-06 for 2026-02-05 24940  hetzner    Chrome
    '64bd7b6d4fe9592ef222055a69580b84a4195916', // 2026-02-07 for 2026-02-06 5650   frontier   Alexa-enabled device
    '663f59ba87a1c5fe3d67b6d5f2a4e48a8773fd25', // 2026-02-07 for 2026-02-06 7922   comcast    Overcast
    '07714a28e1fa854d9b9ad63685eda4531e080606', // 2026-02-08 for 2026-02-07 30600  metronet   Overcast
    '3626f0e092caa09fc018530ab84ca0ec44d4260b', // 2026-02-08 for 2026-02-07 132203 tencent    Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    'b89ab5dab5318abee0379e639a4d8a82958cd184', // 2026-02-08 for 2026-02-07 11664  techtel    Firefox, Chrome
    '4b5b20a8103bbdc226f96a67a99afdbf00c3dbc8', // 2026-02-09 for 2026-02-08 7922   comcast    Edge, Chrome
    'b85116c7b3fd610aa2a28c490e16806f7d5d026c', // 2026-02-09 for 2026-02-08 9121   turktelekom RadyoImporter/3.0
    'db7c346f042c7d05f8323e22148036327b745385', // 2026-02-12 for 2026-02-11 16276  ovh        Chrome
    'cee8e467b014f96644bdb673316179ab222e3d91', // 2026-02-13 for 2026-02-12 701    verizon    Overcast
    'd67d4e7939d8f308b79845234fd7072f8270206a', // 2026-02-13 for 2026-02-12 396982 google     Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '0b80950a259fd47b8e032c01e01069b1355b4f25', // 2026-02-14 for 2026-02-13 16276  ovh        Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '26e4685a2c9b2dd95ab31ceb0afbaded5e02a4e6', // 2026-02-14 for 2026-02-13 197540 netcup     Chrome
    '68308697de65abdeda9dd1526e2e3eb334a69c76', // 2026-02-14 for 2026-02-13 3816   columbia   Overcast
    '995dc9b48b597d9ee15c8b5c678f1076ebeed1d6', // 2026-02-14 for 2026-02-13 209    century    Overcast
    'd4df9b003ad434005af239f4d001773cc9446996', // 2026-02-14 for 2026-02-13 197540 netcup     Chrome
    '3df3e6b5c03aa9c34adb0ef19e41b42146807cd4', // 2026-02-16 for 2026-02-15 20115  charter    Overcast
    'c94ccffe6e85cfca75e3096413bd7817c9684d25', // 2026-02-16 for 2026-02-15 3352   telefonica Overcast
    'de84b4f64f2f3b3126a9469486a5ddd2747636ad', // 2026-02-16 for 2026-02-15 7018   att        acast-tester/1.0
    'a0207c55af87c1cf577fee4e0865d990cb445bd7', // 2026-02-17 for 2026-02-16 3352   telefonica Overcast
    'db447db8f7f472eaa9246487cd639b608a8b9dee', // 2026-02-17 for 2026-02-16 3352   telefonica Overcast
    '1a46db531d7e87b972c539f8093d3d0fc51c60b9', // 2026-02-18 for 2026-02-17 395965 carrytel   Chrome
    '42cfd830a15eba5cfe3a406ae71d6d2186ad685f', // 2026-02-18 for 2026-02-17 214996 netcup     Chrome
    '5260015983f408ce172e29dcf05f755d4432729f', // 2026-02-18 for 2026-02-17 214996 netcup     Chrome
    '8e3c3c9baa43a89aa44e5fc543d0ca09b08605af', // 2026-02-18 for 2026-02-17 20115  charter    Overcast
    '74b8612450ffd22545ed8cc1deb609674ead9d27', // 2026-02-20 for 2026-02-19 3209   vodafone   Chrome
    'a6aa17d87064c62b0e2f6a9c90f234f8456f546e', // 2026-02-20 for 2026-02-19 34471  excom      Overcast
    'f956c9ed013d7fccb5b2fa3f4d85493745e8f3d0', // 2026-02-20 for 2026-02-19 396982 google     Storytel
    '739d51dedddcda9e389f2b0b31848384fbbcfa04', // 2026-02-21 for 2026-02-20 209    century    sciis-media-fetch/0.1
    '76806a02d9b4888af285d55a5b9e14a0ed1402de', // 2026-02-21 for 2026-02-20 212238 datacamp   Overcast
    '4de86d64054c6eeb409b449d370100db8ad28c70', // 2026-02-23 for 2026-02-21 3209   vodafone   Chrome
    '744dcac63adc35f1c8448a41e8116d09c723760d', // 2026-02-23 for 2026-02-21 62240  clouvider  Chrome, Edge
    '7e2af0e4c5872cbb9f77dae518a9ded357000bbc', // 2026-02-23 for 2026-02-21 31898  oracle     Chrome
    '85f6e8b637649132ad5e59a13cd09d412fca7da8', // 2026-02-23 for 2026-02-21 9231   chinamobile Overcast
    'dc0f25ee4d7445869de3867d642a4e8fedcb8c7c', // 2026-02-23 for 2026-02-21 4609   macau      Overcast
    'f07d950a038b8a25b8bbb358a2467f166bbd2739', // 2026-02-23 for 2026-02-21 15943  wilhelm    Chrome
    '15844fca7aedd992d0d85ca5e86a5d1f23c308ee', // 2026-02-23 for 2026-02-22 212238 datacamp   iHeartRadio
    'bfdd9e94e24b6095e939b461ab9a6f35e49b9a37', // 2026-02-23 for 2026-02-22 212238 datacamp   iHeartRadio
    'd63d46588680dd9e4b634d4018d35aa71e0f1462', // 2026-02-23 for 2026-02-22 212238 datacamp   iHeartRadio
    'e37969af06dee56b8b784a177adc18c1cc62c2e7', // 2026-02-23 for 2026-02-22 212238 datacamp   iHeartRadio
    '26cb35e77ec87b8a9401587f9b9547b1fd0b3db1', // 2026-02-24 for 2026-02-23 979    netlab     Xiao Yu Zhou
    '8ef543af2f79f84209ee25ff956a84de2e5f21d2', // 2026-02-25 for 2026-02-24 7922   comcast    audiobookshelf, Apple Podcasts automated checks
    'dd1f82bf7fd6a4eff6092136cd6503070bc59e09', // 2026-02-25 for 2026-02-24 5650   frontier   Overcast
    'e2bad6d13ace90a2eb542698d7b2fcbf20142a65', // 2026-02-25 for 2026-02-24 48090  dmzhost    Firefox
    '093691f825721b35499d21476b40ecfb1bd977d6', // 2026-02-26 for 2026-02-25 701    verizon    Overcast
    'd739d91bdc923b60f7e6afe740c2c7c515921296', // 2026-02-26 for 2026-02-25 48090  dmzhost    Firefox
    '5439c929f918c1e7efe5f96cbb6305be49682c58', // 2026-02-27 for 2026-02-26 12271  charter    Chrome
    'a060cc8ad3366f44933948d1dcdfdb596d3ad755', // 2026-02-27 for 2026-02-26 7018   att        Overcast
    'a98c46b84cc36f9788166667c3d6c3c9a567e03c', // 2026-02-27 for 2026-02-26 701    verizon    Overcast
    '15a6ec4c2dad13b9cee619a9e0c86bba3575058f', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '35d803dee850631d3165383de7ec38d2833bc0a6', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '42a29e9e5b8722e7dbd157ed423f6c6b4cb6575a', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '5225a467513cc2dc2469dffe9235154cfa4b3291', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '5a20843b942c3023b99746c7a5bf5b62dbeed40d', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '75caef5ad4a9151d2326f76d85227a44552275b7', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '7dc2e57e411f0a893fd4fb580b2ae04e48ff1dc3', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '8517baff84c429b6e4a3618a4671593163c287de', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    'bb28903cd345cb94c42c79c9ec019123f5dc44f2', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    'd3ce93b3b572349a833f6aaa0426de536028bef8', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    'd65f7ebf777371eaef9dec9a5e30faaf9abeac89', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    'e9093a3d2b6e8c20dabd58e2c7825fbd8e522ccb', // 2026-03-02 for 2026-03-01 9808   chinamobile Chrome
    '507bf8c29dccd9e2987408f3476d4e9a660db0b3', // 2026-03-02 for 2026-03-01 139080 chinamobile Chrome
    '9f4308580c88b46bfd85e023b10ac5f4899f903e', // 2026-03-02 for 2026-03-01 139080 chinamobile Chrome
    'e53e565162538a07d764467121da04e49f75d847', // 2026-03-02 for 2026-03-01 139080 chinamobile Chrome
    '27e13914811298e9982ebc9164a5e84d9a371bb9', // 2026-03-02 for 2026-03-01 56046  chinamobile Chrome
    'a2136031f2d8d159d0c71cc6d175053a3d1fa6fa', // 2026-03-02 for 2026-03-01 56047  chinamobile Chrome
    '827b1384c6124e8eed3ca7753c946609b936b9fd', // 2026-03-02 for 2026-03-01 24547  chinamobile Chrome
    '8bf58ecf57e8ff941e21c7b446f217fa995947a7', // 2026-03-02 for 2026-03-01 132525 chinamobile Chrome
    '64e6d795b6a6f90a802407cf0028ca1f34c3803c', // 2026-03-02 for 2026-03-01 701    verizon    Overcast
    '869c2a4e1754e1ffd30a96b6883c30f722b7d7b2', // 2026-03-02 for 2026-03-01 395965 carrytel   Chrome
    'c49efc88caa6035756cf3a025a7a55f821610f18', // 2026-03-02 for 2026-03-01 4764   wideband   Firefox
    'c5bfd78c8532d3b328b17863076daf29af196120', // 2026-03-02 for 2026-03-01 5650   frontier   Overcast
    'dbceb88a951abfaee04220f4a5601621d4f60686', // 2026-03-02 for 2026-03-01 19151  bbone      Overcast
    '06462eecde7c69d3129d7931772ee2fff85b82f1', // 2026-03-03 for 2026-03-02 9808   chinamobile Chrome
    '1cccc8f91e8bff3ef1d902ae4ce1acd118caf8fc', // 2026-03-03 for 2026-03-02 11664  techtel    Chrome
    '5e9cb987e8743552291ae0426ef6ff70517651e8', // 2026-03-03 for 2026-03-02 2907   techtel    sinet
    '6005deb6aa09b58d56c1ca0450bdc7c8ca69ab03', // 2026-03-03 for 2026-03-02 396982 google     Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '67466ede7758367fd7c3dff08809e102d4585141', // 2026-03-03 for 2026-03-02 132203 tencent    Chrome
    '825e27478bee9e9cc20f1d3db9f4fece84c3aa4a', // 2026-03-03 for 2026-03-02 7922   comcast    Overcast
    '88549448dd62b5de743d91770657ae64d7f12eaf', // 2026-03-03 for 2026-03-02 701    verizon    Overcast
    '56193b2e3b494600fa20e69ec9fd9bd3697beab4', // 2026-03-04 for 2026-03-03 20115  charter    Overcast
    '62d00692395595850bdad5b71230ce86d97fe095', // 2026-03-04 for 2026-03-03 14593  starlink   Rhythmbox
    '8af9b25b4b8685bc9458d2de3f89a938f2d5a3f2', // 2026-03-04 for 2026-03-03 701    verizon    Overcast
    '0acc1cd1c1e3621ef42edb55ced8c6c4ce764366', // 2026-03-05 for 2026-03-04 209    centurylink Overcast
    '221545f42c91c6e93512fb18d038377a6f5d07e9', // 2026-03-05 for 2026-03-04 1759   telia      Overcast
    'b4d80e057a312df5cff38347598e5c4daab1f398', // 2026-03-05 for 2026-03-04 19108  optimum    Overcast
    'b74ce0fe5fd3bcf77fcf8bfacd469cbc11e1aa5d', // 2026-03-05 for 2026-03-04 396982 google     Chrome, AppleCoreMedia
    '0327eb1e27cc5cced2ed60cfaf7b66df90b1ac4f', // 2026-03-06 for 2026-03-05 7922   comcast    Overcast
    '0d7c742d7fc71b7b9b934fc372bfc769b1d35743', // 2026-03-06 for 2026-03-05 7922   comcast    Overcast
    '4445eebce25cadc60f4b5d70b1838881b80a1ee4', // 2026-03-06 for 2026-03-05 701    verizon    Overcast
    '4ce53043c88c879ea145b8b50379982be3826657', // 2026-03-06 for 2026-03-05 701    verizon    Overcast
    '83202703e223d40c0f0c34dcc42828ae7615f7f0', // 2026-03-06 for 2026-03-05 701    verizon    Overcast
    'd41d0672645b28cd1318894693b7e4e16b17c7c3', // 2026-03-06 for 2026-03-05 701    verizon    Overcast
    '785919185299559fabb6a2845232bbf79a415858', // 2026-03-06 for 2026-03-05 16509  amazon     Chrome
    '1c47c463131532c03ea46e8e03cc1d9cdbef52f0', // 2026-03-07 for 2026-03-06 701    verizon    Overcast
    '6faf64a585b2699f71689d2c01767dd13d6ed912', // 2026-03-07 for 2026-03-06 976    corenet    Xiao Yu Zhou
    '8e09056e2fb88da78ec840206bbd9fda07245da7', // 2026-03-07 for 2026-03-06 719    elisaoyj   Overcast
    'ce62a92463fe01f3d4485822a668feee47f326d2', // 2026-03-07 for 2026-03-06 7922   comcast    Overcast
    '3634431f45c315ff7c4669d4dd7944c01412c6a9', // 2026-03-08 for 2026-03-07 7018   att        castget
    '3de9cc37f1a33f9fe700e44196d8d195c5635e72', // 2026-03-08 for 2026-03-07 2527   sony       Chrome
    'c9a3edfb53500faa2e303d51254c40c513b5375c', // 2026-03-08 for 2026-03-07 701    verizon    Overcast
    '07b8a713e79805f6b145fc0801a2e2c861f5b63d', // 2026-03-09 for 2026-03-08 701    verizon    Overcast
    '1c446ed3a86f28abce89e01db1840de5ddfc9691', // 2026-03-09 for 2026-03-08 24940  hetzner    RadyoImporter/3.0
    '2e1fd87e959655e17ff013b033fa951f1c4c69b1', // 2026-03-09 for 2026-03-08 24940  hetzner    RadyoImporter/3.0
    '0baa04ccd7a97172215c585f3c33b352992f2f58', // 2026-03-10 for 2026-03-09 62240  cloudiver  Overcast
    '4f06622dc7eb16ee154e5c8da6a7deb5852dbce7', // 2026-03-10 for 2026-03-09 701    verizon    Overcast
    '544aac8488ca3abfeed78da03db72e034ec08296', // 2026-03-10 for 2026-03-09 207790 swn        Chrome
    '6069e7120fa29c9ba9cd0d03c7fe6c0e96b947eb', // 2026-03-10 for 2026-03-09 6848   telenet    Dalvik, AndroidDownloadManager
    '7514f3bfdf0e6092beed2a8755be334c45cd4955', // 2026-03-10 for 2026-03-09 6848   telenet    Dalvik
    '85ea9889505023b3c304cb9aad2df77a7b5a3c96', // 2026-03-10 for 2026-03-09 8374   polkomtel  Chrome, Fountain
    'c177e9ed7dc15f47cf2e92daa4666a22ea6bb5f6', // 2026-03-10 for 2026-03-09 7922   comcast    Overcast
    'e06800fc97b35e9ab2cc94e568cb9015accaf2a8', // 2026-03-10 for 2026-03-09 3255   eksintech  Chrome
    '93b89966b482e0bc9e7510e518384d2e411d2d42', // 2026-03-10 for 2026-03-09 215305 mastersoft Chrome
    'd930a9011fe07277e9001f1ce896e8daa15ea75b', // 2026-03-10 for 2026-03-09 215305 mastersoft Chrome
    '218f79c3df91b5ff2122ded231cfa2e94bd76e12', // 2026-03-11 for 2026-03-10 10796  charter    Overcast
    '675c303130cb7c5464b8d2245e60f5299333697f', // 2026-03-11 for 2026-03-10 36180  ciscoiot   Overcast
    'd9c90443166350ea8b91a78fff6908cf92cd7220', // 2026-03-11 for 2026-03-10 701    verizon    Overcast
    '698a51414e2abab5ab0fb1bac2674bef1220bbb3', // 2026-03-12 for 2026-03-11 701    verizon    Overcast
    '0065588e581f6ab3375795eb605e5befbe3e03d8', // 2026-03-13 for 2026-03-12 701    verizon    Overcast
    '5f48fbad0a9cc508a423d571f2e4cb15b2f18329', // 2026-03-13 for 2026-03-12 701    verizon    Overcast
    '79e2d2316ef806b3848583ba143edda4c0a250a3', // 2026-03-14 for 2026-03-13 3352   telefonica Overcast
    'b04bb20aa4194027d5041a8fca931ef750293e91', // 2026-03-14 for 2026-03-13 3352   telefonica Overcast
    '83d08bd65d8150f91a42cd55a015d503dbe9d352', // 2026-03-14 for 2026-03-13 132203 tencent    Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    'a556d85d33979e1b4c32b272c80e426e273aa583', // 2026-03-14 for 2026-03-13 40021  contabo    8903a96d6c264c75b7345bba924574c6 (and others)
    'fa81eac09264967992d06d9ce7ac75bdd3748cbf', // 2026-03-14 for 2026-03-13 40021  contabo    3dbf0115270c4b1cb0b67fe51b6deb75 (and others)
    'b073c4a7dad69459648c3785cd4ae344901f097c', // 2026-03-14 for 2026-03-13 16509  amazon     Chrome, Edge
    '3dbf9585aae5eca7083b061fe78b5e4e9998cd9b', // 2026-03-15 for 2026-03-14 20115  charter    Overcast
    '5e518e224324c5ded04b493bb206c212ebaf0d68', // 2026-03-15 for 2026-03-14 701    verizon    Overcast
    '6179d9ecc95b1092bdbee515cc93f87c81fb6780', // 2026-03-15 for 2026-03-14 4213   krypt      Chrome
    '16f2079a5101baf5e05eb2f186c67d4f9e4cbaf3', // 2026-03-16 for 2026-03-15 701    verizon    Overcast
    '7b8b81d8038b14bee9c02ab6dc48edd2e637e0f2', // 2026-03-16 for 2026-03-15 701    verizon    Overcast
    '7b38b364179f17bb72777ceb2fbdbfde9d495f5f', // 2026-03-17 for 2026-03-16 3255   eksintech  Chrome
    '85121f55fec43499e272d2ddaebb55731c8b5620', // 2026-03-17 for 2026-03-16 701    verizon    Overcast
    'e03475f795a51bce521ccb6d368083ebb8db78af', // 2026-03-17 for 2026-03-16 57269  digispain  Overcast
    'e27072494794ed51a76aaaad77630360d1003cb5', // 2026-03-17 for 2026-03-16 199218 proton     Overcast
    '4eb2d04e89f51061c66d955a9477103d86c463ff', // 2026-03-18 for 2026-03-17 205775 neoncore   Chrome
    '5f66412a7d2b1a7fbaab34a18b9cce92ff37a308', // 2026-03-18 for 2026-03-17 701    verizon    Overcast
    '97ba4a08e3961118ce4ed7a764477e8b0d3d0da7', // 2026-03-18 for 2026-03-17 701    verizon    Overcast
    'e79abc372bc3b82a2eb5f9b61aa5bea34c791466', // 2026-03-18 for 2026-03-17 20001  charter    Overcast
    'ecb6dc8e51defc18bc9507ae09aba86ba8a3be80', // 2026-03-18 for 2026-03-17 19108  optimum    Overcast
    'f336e5e4674ee5a9533aa53ef24ab7b1d6e241dc', // 2026-03-18 for 2026-03-17 701    verizon    Overcast
    '4c727f3c471ccdbd3e12cfacef5b294ff6e42d75', // 2026-03-19 for 2026-03-18 62240  clouvider  Overcast
    '5d5fd4acfbf4cc20f13da82289a55d773ed4463c', // 2026-03-19 for 2026-03-18 701    verizon    Overcast
    '83ce6a7b42448f27abc96db8b8019ffc5397cc1b', // 2026-03-19 for 2026-03-18 4213   krypt      Chrome
    'f4734120290a3c852ef27294624bebf95053e64e', // 2026-03-19 for 2026-03-18 3352   telefonica Overcast
    'abab67bd312f681b5c20a34fa15b415cc1e0ab2f', // 2026-03-20 for 2026-03-19 701    verizon    Overcast
    'ba41b7191aedb8769d33fa0e3807adceec84688b', // 2026-03-20 for 2026-03-19 5650   frontier   Overcast
    'd3ddbd07268128619f52da680a27506f56dedd01', // 2026-03-20 for 2026-03-19 3352   telefonica Overcast
    '6c0490dbf5479694bbb22757f27faae7ffd9c5e0', // 2026-03-21 for 2026-03-20 701    verizon    Overcast
    'ad5457dd557b289a7a27b3e96c6fcc93d5cc054a', // 2026-03-21 for 2026-03-20 57269  digispain  Overcast
    'b044a44dabc1460ac4a16d2bec32c40774d5f96a', // 2026-03-21 for 2026-03-20 3352   telefonica Overcast
    '27a9132ae9168f1b923405e64907aa2a7567e0cc', // 2026-03-22 for 2026-03-21 147049 packethub  Safari
    'a65c49b982b574f0e3d520b40177a02c72cf1df3', // 2026-03-22 for 2026-03-21 3352   telefonica Overcast
    'e42761977bcedc609df2324a09e906e4e5187e86', // 2026-03-22 for 2026-03-21 701    verizon    Overcast
    '11c2c247cd632b20f66b0b2dd01eca44d55a0c11', // 2026-03-23 for 2026-03-22 7018   att        Overcast
    '52e18d38bf2beb144170e5440b6802b5c3160236', // 2026-03-23 for 2026-03-22 3352   telefonica Overcast
    'd9e7ba790dc789669a430e2e3c5fca52a3c5719e', // 2026-03-24 for 2026-03-23 2907   sinet      Chrome
    '082067a1981655fc2b54bf4d7ae0f82303aa6aa3', // 2026-03-25 for 2026-03-24 12887  netia      Fountain, Chrome
    '30152e3902e9ba64a6409054d4de498e4abe3e2e', // 2026-03-25 for 2026-03-24 215607 dataforest Chrome
    'd1133c03a0644223713a26969b7a5622ddc81d68', // 2026-03-25 for 2026-03-24 701    verizon    Overcast
    'ff284692b8c51141742c7289336b111480ca9e04', // 2026-03-25 for 2026-03-24 2856   bt         Overcast
    '232810f401057ef5e5ab063b4e1ea0d504c7cde1', // 2026-03-26 for 2026-03-25 12479  orange     Overcast
    '6571c178b79ca1a1fff3fb5dbbda3e6d91d3ef28', // 2026-03-26 for 2026-03-25 20115  charter    Overcast
    '03e995dd0e86591487f77ab1c7c97b9753761613', // 2026-03-27 for 2026-03-26 6848   telenet    Overcast
    '17af82f46cc7f2295f52fd3c7991b2774aff8978', // 2026-03-27 for 2026-03-26 20115  charter    Overcast
    '3c052961ba0270159d944e301fc88727fe379468', // 2026-03-27 for 2026-03-26 701    verizon    Overcast
    '3c052961ba0270159d944e301fc88727fe379468', // 2026-03-27 for 2026-03-26 701    verizon    Overcast
    '3c910e90acc250f9c6dafea3727154dbd46285f9', // 2026-03-27 for 2026-03-26 7922   comcast    Mozilla/5.0 (compatible; public-episode-downloader/1.0)
    '6a85c65b225ee3eff8cf973eeaa2bfa80be73f4f', // 2026-03-27 for 2026-03-26 20115  charter    Overcast
    '90637c7b53a9239c9916fb521bc81c5bc028fc44', // 2026-03-27 for 2026-03-26 3352   telefonica Overcast
    'b2fd587c24131018d42f5c70a4ef3e651dce7398', // 2026-03-27 for 2026-03-26 16509  amazon     Chrome
    '14ce2d2a498fe72eebe67ae055567143087deb9b', // 2026-03-28 for 2026-03-27 396356 latitude   PodcastWorker/1.0
    '241835feb600ded5be6b8f5d7264a2fbc63e456c', // 2026-03-28 for 2026-03-27 396356 latitude   PodcastWorker/1.0
    '84b37d4c9a3628e266151cd4ad9075d87a550e6d', // 2026-03-28 for 2026-03-27 396356 latitude   PodcastWorker/1.0
    'a730aed423735d6905bf7807a9a8399850507a47', // 2026-03-28 for 2026-03-27 396356 latitude   PodcastWorker/1.0
    'ea318d0eee508df4f38427faf468d4ff435b6ef2', // 2026-03-28 for 2026-03-27 396356 latitude   PodcastWorker/1.0
    'ae7d9a85b536d70b12c69004fb4f3d21d63dda8d', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    'c945ae590f72d33c80d8c4b51b7c4062e1a8b542', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    'cdcac4ec878bb69ff002f6bf0fbbc2d47949fabd', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    'cf5c15df9fc14732585d051f9229dfae5f1928d6', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    'e5aeb9fb6b42fdbb6d15d11caaf814c5c18bdc4a', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    'f4730f1eefdeaba38d46a0a1b76c10bc957b22cd', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    'fab1aea2f3e6d44d1d6f834493ff8eb7967edbf7', // 2026-03-28 for 2026-03-27 30081  cachefly   PodcastWorker/1.0
    '184ce37e674955f212b0e3c66e66fe43d8962b8e', // 2026-03-28 for 2026-03-27 701    verizon    Overcast
    '812230c48601acea3a627bd129e483207db1bf7f', // 2026-03-28 for 2026-03-27 20115  charter    Overcast
    '3b642821e101981b3c5176d06c8c60aa945786e9', // 2026-03-29 for 2026-03-28 8551   bezeq      (various browsers, no show urls)
    '92ac097e8b727b055309a1e417a8cafb588d605d', // 2026-03-29 for 2026-03-28 701    verizon    Overcast
    'a61c508b423120f16b456a1819c923c831882527', // 2026-03-29 for 2026-03-28 1257   tele2      Chrome
    'b1031f65e5daeea1ccc6b0ad3f16309b770fa212', // 2026-03-29 for 2026-03-28 3352   telefonica Overcast, Pocket Casts
    '3421003e81e5a423717336ad964eedc0a3a19474', // 2026-03-31 for 2026-03-30 3352   telefonica Overcast
    '6a13d7f449ff8f2f617b6a16f76febf22d67207d', // 2026-03-31 for 2026-03-30 48090  techoff    Firefox
    '93201072109a110a3e4c6902f0389b4cfe747c6e', // 2026-03-31 for 2026-03-30 151390 rutilea    Chrome
    'dad6e7bb1e020ec3c15981c5a1a145685efbf85f', // 2026-03-31 for 2026-03-30 62240  cloudvider Overcast
    '190859493c26ca896f4774c62614392f6c16077b', // 2026-04-01 for 2026-03-31 31898  oracle     Chrome
    '41bc1c6947a7fb01b012f82beb4aa3614d29cab8', // 2026-04-01 for 2026-03-31 62240  cloudvider Overcast
    '969d522a4ac9cb14b85c3da5940207c9fb4a11d7', // 2026-04-01 for 2026-03-31 701    verizon    Overcast
    'a3c68fa25b7d1a7e73d0ca8aa3ff6d077065bc31', // 2026-04-01 for 2026-03-31 12479  orange     Chrome
    'cab33e005209bf16570a00cc7c26ad56763a8d6a', // 2026-04-01 for 2026-03-31 401243 komi       Chrome
    '0876fbeb039bc21e1d3fc1e7fb96446d93737da5', // 2026-04-02 for 2026-04-01 3352   telefonica Overcast
    '2ee7d3f1a03bdced985652fea59df5e04d79a12d', // 2026-04-02 for 2026-04-01 701    verizon    Overcast
    '56c7888ac2ae7718f2bb11330ca20a5ebcd3c710', // 2026-04-02 for 2026-04-01 60068  datacamp   Firefox
    '5fd3980cf2406ee4ff2fb223580eea951a331114', // 2026-04-02 for 2026-04-01 395965 carrytel   Chrome
    '7526a81b9398c223fe3e0ce62b9d563dda245acd', // 2026-04-02 for 2026-04-01 12302  vodafone   Go Http Client, Chrome
    '76bb3c97d024d5ba03aa030b86caf3a9b64918fc', // 2026-04-02 for 2026-04-01 11664  techtel    Chrome
    'ab325d2f56d6a77b8e38447f2c6a316e99cc6084', // 2026-04-02 for 2026-04-01 396356 latitude   Firefox
    'c207bf1e5bbff3ebb85757d67781339737695c58', // 2026-04-02 for 2026-04-01 19151  bbone      Overcast
    'd4f2fd44bdd5bfeb707f8559075d746ab6f58294', // 2026-04-02 for 2026-04-01 30081  cachefly   Firefox
    'd5365bce8d989dc9ef6af91a9d150cb74ac0f269', // 2026-04-02 for 2026-04-01 30081  cachefly   Firefox
    'ed913e623e2cdaa9658aa5b5bc2344255537127a', // 2026-04-02 for 2026-04-01 5650   frontier   Overcast
    'f1cde804f5a7d50acd50976f40eec657fb1309e7', // 2026-04-02 for 2026-04-01 30081  cachefly   Firefox
    '0c2bbf8c4486bd62b8c3aea62f77edbe29c771c7', // 2026-04-03 for 2026-04-02 136787 packethub  Apple Podcasts, IPTVSmarters Pro, Winamp
    '3713c83d1d33586465f6bc383f0cc06991eee84b', // 2026-04-03 for 2026-04-02 701    verizon    Overcast
    '487474e2b4c89e530b9f6d05c6dff6dbfe16f18e', // 2026-04-03 for 2026-04-02 396356 latitude   Firefox
    'aa6e37c2697c4464bf45ad419de42cfc217f6a7c', // 2026-04-03 for 2026-04-02 396356 latitude   Firefox
    'ab5d6a150c557cb7ef8f7a6d0d632e0fc122d63f', // 2026-04-03 for 2026-04-02 20115  charter    Overcast
    'b785894138545ba66189bfbeb3fb261b79a5cdd0', // 2026-04-03 for 2026-04-02 701    verizon    Overcast
    'c6f8da392d56cc7ec1f4441cf72816a3191e6119', // 2026-04-03 for 2026-04-02 396356 latitude   Firefox
    'e64726dffc87cc4360c84aa09b3204382428a802', // 2026-04-03 for 2026-04-02 3352   telefonica Overcast
    '510755c01189f10524d08924e93198cc031a5ce8', // 2026-04-04 for 2026-04-03 20115  charter    Overcast
    '74ffebdf1a24ad8f2d8f2f9b685341fe375f0286', // 2026-04-04 for 2026-04-03 20115  charter    Overcast
    '830eff6f38f2d186bdaea12d0e82352f5c927016', // 2026-04-04 for 2026-04-03 20115  charter    Overcast
    '7d58b7b3cdebf4ce2a88ff745f9e063221a184a1', // 2026-04-04 for 2026-04-03 701    verizon    Overcast
    'afd7faf544f770febac5bdfa74747b371983c64a', // 2026-04-04 for 2026-04-03 6848   telenet    Overcast
    'e03d1c7bac46b255225fdd1b2a3516c2a50661e3', // 2026-04-04 for 2026-04-03 1257   tele2      Chrome
    '48cf1fed197c6f07ae4cf8128df3952b879664e1', // 2026-04-05 for 2026-04-04 3255   eksintech  Chrome
    'ee7ecb5b12ddeedb8f879b323ee95772e0872d49', // 2026-04-05 for 2026-04-04 701    verizon    Overcast
    'e1f47f1497713268ef1087adfcf386ca6aac258b', // 2026-04-06 for 2026-04-05 701    verizon    Overcast
    'a16d98f8aac7f602756cfc189ea8fb499284fa25', // 2026-04-07 for 2026-04-06 701    verizon    Overcast
    'cc5c982dfe240e186ec7ff61b11a2c783c78c365', // 2026-04-07 for 2026-04-06 701    verizon    Overcast, Apple Podcasts, AppleCoreMedia
    '2c502b7b00ce2b014ece4b7601d98643626704dc', // 2026-04-07 for 2026-04-06 17676  softbank   iOS WebView
    '50c3617a3fa4649a59af0b75405d48150d36906e', // 2026-04-08 for 2026-04-07 3352   telefonica Pocket Casts, AppleCoreMedia
    '5f4a1a16fca87e0635e362998968ced4a997980d', // 2026-04-08 for 2026-04-07 7922   comcast    Overcast
    'bdac79ba2cebf662d9dd84be54e220cd6e013846', // 2026-04-08 for 2026-04-07 701    verizon    Overcast
    'c80245a8be0f585b991ef8dcad886276d06424a6', // 2026-04-08 for 2026-04-07 3352   telefonica Overcast
    'f075f93b7b1071c25113f8d1814dd86535ef217e', // 2026-04-08 for 2026-04-07 701    verizon    Overcast
    '151e10c2049eb57033eff1efec2785d423d5b897', // 2026-04-09 for 2026-04-08 30600  metronet   Overcast
    '9404aa36a0fb59a1eba3536ac98e854b39d09a8a', // 2026-04-09 for 2026-04-08 12479  orange     Overcast
    'a6ff37033edef47dd6c4fa4eec6a2a0068f94015', // 2026-04-09 for 2026-04-08 701    verizon    Overcast
    '835883bf2bc1b7a5e5d0f723e5d26f5c3884d5f9', // 2026-04-10 for 2026-04-09 47583  hostinger  Chrome
    '862abe305c9195eec6c025c572da8c8e1bfcd080', // 2026-04-10 for 2026-04-09 212238 datacamp   Chrome
    'ba7258fe96e4ccb99053c9cc47091f29eaee92dd', // 2026-04-10 for 2026-04-09 7018   att        castget
    'c28bbaf32413581fab3bd709781d44221f589e16', // 2026-04-10 for 2026-04-09 48090  techoff    Firefox
    'dc1e3d69808270ed86f5cb3f1ca4c73dfc858000', // 2026-04-10 for 2026-04-09 51500  servisnet  Chrome
    '25ec8becab4c32ef5e37893c342a3b2a5aabd591', // 2026-04-11 for 2026-04-10 111    bu         Chrome
    '6b990992a03198e5e1011a06d5bbfb720550e5a6', // 2026-04-11 for 2026-04-10 40785  omniva     Podnews, iTunes
    '95f68b72578b390f3e0179b704ed480ef4528060', // 2026-04-12 for 2026-04-11 24940  hetzner    gpt-in-mind-podcasts-v2/0.1 (research)
    'e671c815a70d56beeb4ea222c712d7b16f989d45', // 2026-04-12 for 2026-04-11 24940  hetzner    gpt-in-mind-podcasts-v2/0.1 (research)
    'f977084e45120e1f57b97de33895afa4e0fba2c4', // 2026-04-12 for 2026-04-11 24940  hetzner    gpt-in-mind-podcasts-v2/0.1 (research)
    'fc0283a40140c9a3e2b1ff39d18f265f0152e6a8', // 2026-04-12 for 2026-04-11 24940  hetzner    gpt-in-mind-podcasts-v2/0.1 (research)
    'c306a046404d34077c42b08060b5c53293e00354', // 2026-04-12 for 2026-04-11 3209   vodafone   Edge
    '32aeb56c8011b08561d4cc22941255d5ddf623ef', // 2026-04-13 for 2026-04-12 20412  clarity    Overcast
    '6646eb665a009a3f3259c70250633e04261da78a', // 2026-04-13 for 2026-04-12 9808   chinamobile Chrome
    'b732e0b79fb2888960219afd8a8ce45d91be1d18', // 2026-04-13 for 2026-04-12 1257   tele2      Chrome
    '200020169ad990527987b4169dd3d80ae440a669', // 2026-04-14 for 2026-04-13 976    corenet    Xiao Yu Zhou
    '91f0942a394f166b3ea460b22fda408ba13455e8', // 2026-04-14 for 2026-04-13 39647  enreach    AppleCoreMedia
    '81df59e903464a27fe4912334e692527471849e7', // 2026-04-15 for 2026-04-14 20412  overcast   Overcast
    '7c6953f54d09d6a7f72777e6f6f72b293544077d', // 2026-04-16 for 2026-04-15 9808   chinamobile Chrome
    '89c14f46835cb3580f3cc35473fa6c46c31ae9a0', // 2026-04-17 for 2026-04-16 701    verizon    Overcast
    '01cf541fd0cb795f31d9dbe6d54edf3eccb61b50', // 2026-04-18 for 2026-04-17 15997  intelligent Overcast
    '388be4a30f8eb8d0fd83cd0c865e5d5b6f2309b5', // 2026-04-18 for 2026-04-17 20115  charter    Overcast
    '40e51b8b227e651ba18caef81d396a118f4cda74', // 2026-04-18 for 2026-04-17 202779 evobits    Chrome
    '7841f350e1342332286921881afcf5bdaf8a3085', // 2026-04-18 for 2026-04-17 701    verizon    Overcast
    'a53263d5a7f64f9c7f67391960fe594a9bacfb58', // 2026-04-18 for 2026-04-17 701    verizon    Overcast
    'a7ffa2c51741470a55472138e862b7e191da8632', // 2026-04-18 for 2026-04-17 20115  charter    Overcast
    'aa01844d65ecbc8b77b2128d44308a904af3af6e', // 2026-04-18 for 2026-04-17 9141   p4         Overcast
    'bbb967c61161841150ceb1c6d4184994e1630fc0', // 2026-04-18 for 2026-04-17 212238 datacamp   Chrome
    'e06eb6a9231b15812c8be77dfac1960c2eda6dfb', // 2026-04-18 for 2026-04-17 20115  charter    Overcast
    '0ae63af5d0c7eea4a129d4fe9d7818619ad72944', // 2026-04-19 for 2026-04-18 20115  charter    Overcast
    '20c0a5f890a95402b06a7d98976b61a518500a5a', // 2026-04-20 for 2026-04-19 400238 pieg       Chrome
    '24f73762c3953be73d2e2cc48c1b385a181ef3da', // 2026-04-20 for 2026-04-19 20115  charter    Overcast
    '4492221dad6eb8c632176bdf70c96ce3e544b68e', // 2026-04-20 for 2026-04-19 4788   tm         Internet Explorer
    '7a1f43a880809575e76b0ae79354d9bc61511f0c', // 2026-04-20 for 2026-04-19 701    verizon    Overcast
    'e4d4d27ae86dccf3d78ab2f941823268835c0cf8', // 2026-04-20 for 2026-04-19 20115  charter    Overcast
    '1a303aa3a8fa9c155a589750182f45346a9edb87', // 2026-04-21 for 2026-04-20 6327   shaw       Mozilla/5.0 (compatible; PlayNext/1.0; +https://playnext.fm)
    '368c8f6434f3add062026d259a2e8ea39966a829', // 2026-04-21 for 2026-04-20 20412  clarity    Overcast
    '5c1515d5921c0a03fa7d031a53ce48d9791f375d', // 2026-04-22 for 2026-04-21 3320   telekom    Overcast
    'f03abefb0feb257b9af68f39f95745118692112f', // 2026-04-22 for 2026-04-21 701    verizon    Overcast
    '006d511a9962b749ee23612a974ded4f6c971f00', // 2026-04-23 for 2026-04-22 3209   vodafone   Chrome
    '3c1f127d5c202d7708763728a375dbfede2f9a9f', // 2026-04-23 for 2026-04-22 4788   tm         Mozilla/5.0 (compatible; podcast-renamer/1.0)
    '5f6c7552fc97af591d3fd46b6ac3d6202f0d9ae9', // 2026-04-23 for 2026-04-22 57269  digispain  Overcast
    '7ecfbcd911e7dbefcfc125713c91c9b49d37c246', // 2026-04-23 for 2026-04-22 3320   telekom    Overcast
    'cdc50419a92198c46c7d38355530bfcf138a37ee', // 2026-04-23 for 2026-04-22 7922   comcast    gPodder
    'fc294d51925fd0cb05cb78fad03610733b5a0be8', // 2026-04-23 for 2026-04-22 7922   comcast    gPodder
    '0c206b3898ff48c38b5f97f1148a19e4bae1e5ff', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '0f4a1de7f49134cec456c82d0f4701aa3aca1e96', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '30cb0ff30968e9f8b74ad5378e521910aee71e29', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '3cb38638505fa1522ff696d3d71f7f05d7e4c870', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '3f88206bf1175700303f14e9a10857b34ec030f7', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '57665dd92674ffe6b11509b6236a76fd6b94f502', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '6794463f28c9985020b8175dcc0ddcabf0b5c6c7', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '6e373e4be974548bab5d9370995cfe9e73da0c06', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '6fe2466feb03b43fc4105df8342cab0b6f3669b4', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '74d4db0f95735edf939b1ad699c102220bc406bf', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '790c9b5423ad27d09fc8fc5f31bee06db4739a36', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '7b6ededd647ccd289e08e3cc186b1c7bf355e5d3', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '7c100abfc0cf24b614e466e12d5962d70fc429d1', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '8d3bce4d9b3a5e1ceda704dd3133d5d56471f127', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '91b0452dc969afedcdafc4fbdb54c5737a092667', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '91c9d27c0645c8fb8647cfa152ecf9d1c0b75873', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '97214076e26301fe9ceeb940becc8dfbc973304c', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '9b1e5f0a1f7a574a3c7ab555cc8de713fcdca47a', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'ad63dcb26c4a72288fa07f897b2965dfe81471f2', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'b19a655667fe3b5579895d4810cd1ff7077f54f2', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'b642ab62bc3e0622ef6b87e9e660c4ae64139722', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'b7484bb9f271da05d81793b7022edd688758caf4', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'b9816183e8107591de2d4550d9d3cb082572dc6e', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'bad618b2e4c3f937e2152a8704b12bb0f9ff478f', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'ca9f7889028715ad373edf6eef57681c956c043f', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'cc355c543053861fb10bdaff203dc35f6a34f4ef', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'dedb1fa516889ad3bd7fe914b78f2220d72da432', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'df2b6d45d73ade09689ed0ceb97d419bcde837ea', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'e591d53eb0a0e93eb5d6fd6319b538799f33b067', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'e8bebfe9fa8609b320612b94f460d3b14b254fa2', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'ec8332dc93db25d9bdc13bf9a258fc667dc0eedc', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'ecb29ef63a51dedc15085e8c1b4c1fb668066f05', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'f443565f6a0376cf702d924d01d36ecf94fc749a', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'fb6abfc6f418d6c09e8a063d43a532b9b5ebef62', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    'fd250e48488911de380b6b69cdc16e0abecc824d', // 2026-04-24 for 2026-04-23 2907   sinet      Chrome, Firefox, Safari
    '46eb8c0618350e0f6e51e3d88ff82b5254c0cfc9', // 2026-04-27 for 2026-04-24 3320   telekom    Firefox
    '85936616ce1cc94811de217f78d5a5a49bdd3e50', // 2026-04-27 for 2026-04-24 25776  okla       Chrome
    '9f59e426caef3836341ce64fac910578de59c4aa', // 2026-04-27 for 2026-04-24 3209   vodafone   Firefox, Chrome
    'b66c7055a759469fd8853855328ba6ccb617cfa0', // 2026-04-27 for 2026-04-24 4922   shenandoah  Overcast
    'fdb4febd4979924b591f7a62e2ed213f399af551', // 2026-04-27 for 2026-04-24 701    verizon    Overcast
    '0de4833c627591557ff38c2b4efaaf73e5080984', // 2026-04-27 for 2026-04-25 20001  charter    llmfeed/2.0 (+https://github.com/llmfeed)
    '1a62392dfc852a9523677c8b8a38ec28f1088aa4', // 2026-04-27 for 2026-04-25 701    verizon    Overcast
    '564665fb967f8f15d2b0b4313f42278400d1cabe', // 2026-04-27 for 2026-04-25 701    verizon    Overcast
    '9fe6edc39e004644d1265dcbd72f4f4f3436188b', // 2026-04-27 for 2026-04-25 6057   nacional   Overcast
    'faeb2bc17d8facc9d016ffbc00ff37105270058f', // 2026-04-27 for 2026-04-25 6057   nacional   Overcast
    '6216bedb928080a295bea3487904a1869ec84767', // 2026-04-27 for 2026-04-26 25776  okla       Chrome
    '8473f022912415ea43bcf22a88d8a1307470708c', // 2026-04-27 for 2026-04-26 701    verizon    Overcast
    '9cbb74597121b2aa6abf3cfca1a8b4a325c4b75a', // 2026-04-27 for 2026-04-26 701    verizon    Overcast
    'a593f0fe662777001dd763c4a5046dd5a4cd92da', // 2026-04-27 for 2026-04-26 6461   zayo       Overcast
    'cb704296639910ec3bac240f940b400739b16150', // 2026-04-27 for 2026-04-26 34471  freetech   Overcast
    'cb831f525ee01fe131407a74930e175e508848ae', // 2026-04-27 for 2026-04-26 6057   nacional   Overcast
    '25320c112825913e5e6547cc681608454c63676c', // 2026-04-28 for 2026-04-27 6057   nacional   Overcast
    'ab2f1c5c46caffab7d636b0332d471caadbf8bc3', // 2026-04-28 for 2026-04-27 6057   nacional   Overcast
    '527611823173da3dc1a8fdf136bfb46128d42cd7', // 2026-04-28 for 2026-04-27 8075   microsoft  Chrome
    'a38c88f6ba15de6116a7c4f60035b02454defc81', // 2026-04-28 for 2026-04-27 8075   microsoft  Chrome
    'a8b45be587ce545a3cfd8fec0b8eab1bb83b4cac', // 2026-04-28 for 2026-04-27 8075   microsoft  Chrome
    'f7acda1b3fd8b7db275506b5b05015da0a8937de', // 2026-04-28 for 2026-04-27 8075   microsoft  Chrome
    '9e279905ae8a5a7bedddab6706f1bc3854742bee', // 2026-04-28 for 2026-04-27 3352   telefonica Overcast
    '0e0e07cd54ed709ea9ed84b0f20829a28262a2ed', // 2026-04-29 for 2026-04-28 202779  evobits   Chrome
    '49a3d6c1e8eb5af755a91b3df24595f9201d58d9', // 2026-04-29 for 2026-04-28 701    verizon    Overcast
    '6848d908edc53a03cf6c6187bf2b670abf057a77', // 2026-04-29 for 2026-04-28 6057   nacional   Overcast
    '823d67a40e154258b2b4ac522f6e414b55edb73c', // 2026-04-29 for 2026-04-28 6057   nacional   Overcast
    'ac9df7262099834b851c776ff4d69222a1b82b5f', // 2026-04-29 for 2026-04-28 20115  charter    Overcast
    'dae09a506b96970a66660b6f763e3cd05cc8b5bb', // 2026-04-29 for 2026-04-28 20115  charter    Overcast
    'c3271b1eef8f5bb3369a94c6f20d27c684750d59', // 2026-04-29 for 2026-04-28 701    verizon    Overcast
    'dc69f5ddc58fba51a0bc4ab48ce05d83d968ced2', // 2026-04-29 for 2026-04-28 7922   comcast    ConduitMCP/1.0 (+Lab36)
    '0ec725b568b0dcab78ca1f81d1e07f7775bdb52a', // 2026-04-30 for 2026-04-29 20001  charter    Overcast
    '1487bf8215fb60ff71ac75679c61e012628c93f2', // 2026-04-30 for 2026-04-29 6057   nacional   Overcast
    'e5fea21fba0a574aab4eab41612f902ea45cab7e', // 2026-04-30 for 2026-04-29 6057   nacional   Overcast
    '22a33268ea26741d329bfde3386aa073be8cf301', // 2026-04-30 for 2026-04-29 20412  clarity    Overcast
    '80184bb89478dff5e77e4616eb6ba6c04b9c20b2', // 2026-04-30 for 2026-04-29 20412  clarity    Overcast
    'bf01e7092ebdeb038f596d8fd26dc2cea1cd017e', // 2026-04-30 for 2026-04-29 20412  clarity    Overcast
    '2aa8024b2748912e166da3574cd17e03495b4544', // 2026-04-30 for 2026-04-29 701    verizon    Overcast
    '3fcd8ef4f8efa141fac04e2c33bf494f7bba7160', // 2026-04-30 for 2026-04-29 701    verizon    Overcast
    '40e0a602222948da3ce3ac007fcd27fef4cc69a2', // 2026-04-30 for 2026-04-29 701    verizon    Overcast
    '6f2ecd483418ddf30739a16905fd1b6049c72f3a', // 2026-04-30 for 2026-04-29 20115  charter    Overcast
    '98816856d16457c8d1c6957d71cf1fe3735e708c', // 2026-04-30 for 2026-04-29 20115  charter    Overcast
    'bdf1c67499afd4de7a43ee164388597f30ffc8aa', // 2026-04-30 for 2026-04-29 20115  charter    Overcast
    'e7cecf812199dbf76e8d4a3ee1dd129add122e27', // 2026-04-30 for 2026-04-29 20115  charter    Overcast
    '9a3bcc8528ff86c15e5c30fd6b82e9b4a8096a32', // 2026-05-01 for 2026-04-30 20115  charter    Overcast
    'd4cdf1a4971a7ed5a9e30aa1cb5f57e6bde61a04', // 2026-05-01 for 2026-04-30 20115  charter    Overcast
    'd610cb8fde7d07b97324038faafa59a57052cf5d', // 2026-05-01 for 2026-04-30 20115  charter    Overcast
    'db4a76727740d40fa9a58ee5b6b45819897b9b96', // 2026-05-01 for 2026-04-30 20115  charter    Overcast
    'e1246181cbefdd37ac2652858a79fa052b1b513d', // 2026-05-01 for 2026-04-30 20115  charter    Overcast
    'a87ae7d975c169ebcc8e2de4a0a4ee8e0f0d453c', // 2026-05-01 for 2026-04-30 2907   sinet      Chrome
    'c236607978d4ab7096d0b66bf86700f4c159134e', // 2026-05-01 for 2026-04-30 6057   nacional   Overcast
    'cdc07d31d000ec1065dd08e83e3833b8c4d541d7', // 2026-05-01 for 2026-04-30 15704  xtra       Overcast
    '16fd46783e98874ac98ce7a49ff9ee28d382a0e5', // 2026-05-02 for 2026-05-01 701    verizon    Overcast
    '17749b121bc6287eb54c7519a86248cd5e52cee9', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '18425bf70d1aa02e96dd36f6fc9b579529e89f55', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '18aaadc2dd5854165e3fca0344ba94b269254dc6', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '296315b2364d1bf2533e724094477f273631aded', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '2e41133102be928b2323388ed1960d4f3dd99918', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '43404b679b1d6a2e531fc093b1ed10489133b1f7', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '603534291ff3b8eb244d88954b6b8252459674ab', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '660b18a72d86b1995005454ffc392bf448c1e229', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '73ac8a25c50aee79b0ab1dcd4b24079e380376bb', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '7b2b15523191e5afc8bd5bfa63d26c5dcd336536', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '7ef94c17c7cab7326512a5b461a2e117f365d665', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '87fa6748a4322e8a83f82563eda81ea19af831a3', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '8e0846472b73d6ac8c88bb823917c11b85248c94', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '9e6d737a419390b0b099eaa4b9fd111ed0368b0f', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    'ca833e36b371bd0b3baaa22cd754bd8ec3c91e3f', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    'e011308b4d97c357525e2b1071aa4af64fb733ae', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    'e2825c3e21a97aa64dac0c218a147b54dcb5bc1f', // 2026-05-02 for 2026-05-01 2907   sinet      Chrome, Safari, Firefox
    '234159ca9485b30fe36ec0f558ca11cf948884da', // 2026-05-02 for 2026-05-01 11664  techtel    Firefox, Chrome
    '2c7e67d58f95f456592d81f8bb0a08c62df1e061', // 2026-05-02 for 2026-05-01 6057   nacional   Overcast
    '3ecfe5ba389105add8c8f0503a4734f9247d0d93', // 2026-05-02 for 2026-05-01 6057   nacional   Overcast
    '35f3990fd75837355af040a8d6aae717465f765d', // 2026-05-02 for 2026-05-01 202779 evobits    Chrome
    '4064301f2b6c11d3daaec75675c61f9a65b49da2', // 2026-05-02 for 2026-05-01 15704  xtra       Overcast
    '5883b1cbfd1758adb4f24fbba17deb522e7962c1', // 2026-05-02 for 2026-05-01 20115  charter    Overcast
    '592269fcec22781c66096a521f13b64144cd2b25', // 2026-05-02 for 2026-05-01 20115  charter    Overcast
    '6a52fa31c8207c1c0853367104497102d46b699d', // 2026-05-02 for 2026-05-01 20115  charter    Overcast
    '91e341d78d515e847b71f151e76555fb1f4b3130', // 2026-05-02 for 2026-05-01 20115  charter    Overcast
    'd4992b892685a1e2026b64d9c83596d4bc2c708b', // 2026-05-02 for 2026-05-01 20115  charter    Overcast
    '7246bd2da8a3924163e237004abb3088ed945936', // 2026-05-02 for 2026-05-01 19151  bbone      Overcast
    'bf0518627077f0f79793bb0b51521513c7da31d2', // 2026-05-02 for 2026-05-01 20001  charter    Overcast
    'c0ff02d1d7dc29817be484f25030a0d1876d019d', // 2026-05-02 for 2026-05-01 3352   telefonica Overcast
    '4b1eba26047264cb95c5d7950d4e31448983d5ef', // 2026-05-03 for 2026-05-02 20001  charter    Overcast
    '5a2385dd18d55c98f1e6da5a1ada1129ef9ebc9b', // 2026-05-03 for 2026-05-02 2907   sinet      Chrome, Safari, Firefox
    '5ce530107b3e259e9a42d36c8c75486967bdbfd3', // 2026-05-03 for 2026-05-02 2907   sinet      Chrome, Safari, Firefox
    '6e70e638e7a82872ec11b1ddf52d32259488838d', // 2026-05-03 for 2026-05-02 15704  xtra       Overcast
    'b9c80b8d611830d17ce8a3eaffba4406921b32fe', // 2026-05-03 for 2026-05-02 701    verizon    Overcast
    'c97ed19c930d8b93028c4afaccd47778cadfda3a', // 2026-05-03 for 2026-05-02 209    centurylink Overcast
    'f102dbe17ad966a39ba5d9104221b6db58d752a4', // 2026-05-03 for 2026-05-02 25776  okla       Chrome
    '45e3fa0ec4f61fad90de2f6835af10351467c1d1', // 2026-05-04 for 2026-05-03 2907   sinet      Chrome, Safari, Firefox
    '88348a118b45135784b91f7a8fec82ed80858e45', // 2026-05-04 for 2026-05-03 2907   sinet      Chrome, Safari, Firefox
    '8a80e28dffe44366caaeed17469ebf509d31b1bd', // 2026-05-04 for 2026-05-03 2907   sinet      Chrome, Safari, Firefox
    'ca04bade2a6da8f853880b55e90ccf7f8477eb72', // 2026-05-04 for 2026-05-03 2907   sinet      Chrome, Safari, Firefox
    '6bff70446d81708a748202df215d9809b961dd73', // 2026-05-04 for 2026-05-03 401243 komi       Chrome
    '94f7587100b87749418f6c0501ee3281aac3f053', // 2026-05-04 for 2026-05-03 701    verizon    Overcast
    'a941b39797e0e8dbd0966587dd240bc0a43421af', // 2026-05-04 for 2026-05-03 701    verizon    Overcast
    'b7c0919eb9736b9c6c16af38bfa3a8d00a13b06e', // 2026-05-04 for 2026-05-03 701    verizon    Overcast
    'f547c2fb1153848616045ae42f298af0f1e0664a', // 2026-05-04 for 2026-05-03 7922   comcast    Overcast
    '11f6d2741ec5fa63c79b7f7860f3bae52fa07b85', // 2026-05-05 for 2026-05-04 701    verizon    Overcast
    'a536a60d3066c47dc923f620cc083ae013e15be7', // 2026-05-05 for 2026-05-04 701    verizon    Overcast
    '7abdd8c30462e10cff88dfa712cb24df3a4f24fe', // 2026-05-05 for 2026-05-04 16863  hometele   Overcast
    'c58059306c203a4b85ca74657d70502fe4e1f86b', // 2026-05-05 for 2026-05-04 2907   sinet      Chrome, Safari, Firefox
    'e80863fbb5d0bc7a30872b1e8f1435d691c865f2', // 2026-05-05 for 2026-05-04 2907   sinet      Chrome, Safari, Firefox
    '2cfa1b6959c8f0bfdb9fcd3a40ac968cc9b93986', // 2026-05-06 for 2026-05-05 401243 komi       Chrome
    'd0c34a5caba7536ce7c1ce03dc209fe9a87ae2d4', // 2026-05-06 for 2026-05-05 2907   sinet      Chrome, Safari, Firefox
    '6397613a8ff41ed64bfd18d51c4a3d8328a569f6', // 2026-05-07 for 2026-05-06 701    verizon    Overcast
    '7ba5b4f869301e23fe74d771c33659649b8434d0', // 2026-05-07 for 2026-05-06 400238 pieg       Chrome
    'c8ec312425bd405af0be6b1ed70c5e62ae87f736', // 2026-05-07 for 2026-05-06 7922   comcast    Overcast, Apple Podcasts, AppleCoreMedia
    '4781fe01bf3bdc2a27c72f688457ec1e18af1af6', // 2026-05-08 for 2026-05-07 7922   comcast    Overcast, Apple Podcasts, Apple Podcasts (Watch)
    '871106240f97ad3837d65d351af5957101d5d0ec', // 2026-05-08 for 2026-05-07 20412  clarity    Overcast
    'bcb8aafb1899cf9b37593a4153308dcb0a9e3de3', // 2026-05-08 for 2026-05-07 20115  charter    Overcast
    'd40e453365858248a02e64cec8567c157b958b27', // 2026-05-08 for 2026-05-07 7922   comcast    Overcast
    'e9c8aa3ab7824b29e251d96b229c37d2ec9e353a', // 2026-05-08 for 2026-05-07 20412  clarity    Overcast
    '34447ce6a72ae4137be5d38da40362c1436b4a60', // 2026-05-09 for 2026-05-08 151390 rutilea    Chrome
    '933e4742d521ba86db20b63858c6333d48e8f075', // 2026-05-09 for 2026-05-08 701    verizon    Overcast
    'd9e194cf4b034ca7238534de3014dd4a562008b2', // 2026-05-10 for 2026-05-09 2907   sinet      Chrome
    'fe04ec4d9be77d31109e411500a6882e2d34bfce', // 2026-05-10 for 2026-05-09 7018   att        Pocket Casts, Podcast Guru, Podverse, Castamatic, Overcast
    '7d3479ceb0ff25163f5dcf6d882003d96312a8c4', // 2026-05-11 for 2026-05-10 701    verizon    Overcast
    '05007b9f9959b90f859077817b4b1f5af8d6adef', // 2026-05-12 for 2026-05-11 47790  netfala    Overcast
    '10c774343ff6788d7351d225f51abd6cd9f2f23d', // 2026-05-12 for 2026-05-11 15997  intelligent Overcast
    '14e58514497465711a3ae6c228ab29b63d84871f', // 2026-05-12 for 2026-05-11 701    verizon    Overcast
    '62d670a1ae0e051f657248fdc6aa62b267745c42', // 2026-05-12 for 2026-05-11 3320   telekom    Mozilla/5.0 (compatible; kidou-downloader/1.0)
    'a1c78ee7d843f1a50dea5ac1794e56f8c5b13dcb', // 2026-05-12 for 2026-05-11 11427  charter    Podcast Addict, Chrome
    'bf32dee96870b47dd37085c74fc7ede187951e8b', // 2026-05-12 for 2026-05-11 7018   att        Downcast
    '02dcddbb880e0641e482488830ebaad0a9bd4c19', // 2026-05-13 for 2026-05-12 2907   sinet      Chrome, Safari, Firefox
    '6b98b5cd002d59df30223013614c820e70032ec6', // 2026-05-13 for 2026-05-12 2907   sinet      Chrome, Safari, Firefox
    'affb1d7b737ccbb5b99c7a0984bc3915d13a06ec', // 2026-05-13 for 2026-05-12 11427  charter    KutPod-Importer/1.0 (+https://kutpod.io)
    '0cd3f69c24fc8a76130340abd9d1081d0bb344e4', // 2026-05-14 for 2026-05-13 701    verizon    Overcast
    '027735bc1293e91386c91f48d968b363df920960', // 2026-05-15 for 2026-05-14 5607   skyuk      Overcast
    '83b060d5cd43345f9afc47f1162f3fe794e10834', // 2026-05-15 for 2026-05-14 48090  techoff    Firefox
    '881fc9092f3c8c96e4be5a65bfdc5ceacd08f23a', // 2026-05-15 for 2026-05-14 20412  clarity    Overcast
    'af4df70386bd345fe376f64ef15ef60fbc2f7e0b', // 2026-05-15 for 2026-05-14 701    verizon    Overcast
    'd8bc26fde80f598df360a38780f390529ef23eda', // 2026-05-15 for 2026-05-14 4808   unicom     Chrome
    '765ec672646d4ec26694bcfa752451b9475f83ec', // 2026-05-16 for 2026-05-15 9141   p4spzoo    Overcast
    'b149e51fed475bbe08c68f733e111b8d40df5b2c', // 2026-05-16 for 2026-05-15 701    verizon    Overcast
    'd632af36a291af3867a104f812132de686ea6575', // 2026-05-16 for 2026-05-15 20412  clarity    Overcast
    '679fcda9ecf848a5c231f1eb03b9d1266a971a98', // 2026-05-17 for 2026-05-16 701    verizon    Overcast
    '09d9b182faf269d02c822f02a83899e2620e3070', // 2026-05-18 for 2026-05-17 701    verizon    Overcast
    '9f9e7e80d3104334bdc2b014e991d32a11fe4a86', // 2026-05-18 for 2026-05-17 48090  techoff    Firefox
    '365fa1e5ae09a00e09764aadde6627e6287c6bf3', // 2026-05-21 for 2026-05-20 3352   telefonica Overcast, Pocket Casts, Castro
    '1fe65f8ceb8da3dd61b6ca3c894df88fc2e66322', // 2026-05-22 for 2026-05-21 3352   telefonica Overcast, AppleCoreMedia
    'dac288d7de9f859e663f2823d6d3b5ee437a9205', // 2026-05-23 for 2026-05-22 14061  do         Mozilla/5.0 (compatible; jamie-loader/1.0)
    '758b24b12685d289a34f082fdacca70cb5f759ce', // 2026-05-24 for 2026-05-23 399386 laramie    Overcast
    'daddbb6c98e3981035739999495addf433bd5b50', // 2026-05-24 for 2026-05-23 24560  bharti     Chrome
    '5662fe0896f3361142b39b712e4ed2ce45eed419', // 2026-05-26 for 2026-05-25 7922   comcast    Overcast
    '6e7b9f4660742bf44c82395bae6cdd63ec6a5e7d', // 2026-05-26 for 2026-05-25 5650   frontier   Overcast
    '48c435fa07dab9ef8c310f13b083684ea7920e60', // 2026-05-27 for 2026-05-26 13335  cloudflare Chrome
    '8eb6a7fe3b1b1776cab636ca5ef6b0ace15559de', // 2026-05-27 for 2026-05-26 13335  cloudflare Chrome
    'a410636589e9926e993c8fb84355e8d61a088666', // 2026-06-01 for 2026-05-27 12876  scaleway   ktor-client
    '0e3bf5df85fc7c359347fde75e34f10d072d8f67', // 2026-06-01 for 2026-05-28 396982 google     Chrome, Edge, Firefox
    '19f95c4a4111d968e6392e52a6550f768d930c1d', // 2026-06-01 for 2026-05-28 396982 google     Chrome, Edge, Firefox
    '228546c6810fc78c658a5b5a0f9e787923c4cf52', // 2026-06-01 for 2026-05-28 396982 google     Chrome, Edge, Firefox
    '23e228d13ff4c043825df4d150a586cdf6044d90', // 2026-06-01 for 2026-05-28 396982 google     Chrome, Edge, Firefox
    '39b8a050be25e7d40507e06e95801501fcf477df', // 2026-06-01 for 2026-05-28 396982 google     Chrome, Edge, Firefox
    'd14d2ff9bf2e9aa54ae0a873cc4e4374f25c569d', // 2026-06-01 for 2026-05-28 396982 google     Chrome, Edge, Firefox
    '0fe37539b89dbdb992c143bd5957d10a4b836338', // 2026-06-01 for 2026-05-28 7018   att        parc/0.1.0
    '0347ad9d805620bc3ac4a8c9f7c7d57e55c8c823', // 2026-06-01 for 2026-05-29 11427  charter    Overcast
    '32fec81943297b261da11e135c3d67f8c0d73112', // 2026-06-01 for 2026-05-29 47790  mariusz    Overcast
    '75dc46c96c8d7ea75ec0bf25f9d1abc3e2a3534c', // 2026-06-01 for 2026-05-29 3352   telefonica Overcast
    '0347ad9d805620bc3ac4a8c9f7c7d57e55c8c823', // 2026-06-01 for 2026-05-30 11427  charter    Overcast
    '32fec81943297b261da11e135c3d67f8c0d73112', // 2026-06-01 for 2026-05-30 47790  mariusz    Overcast
    '9213a35c96d2c9675adb5082392dfb14c93a755e', // 2026-06-01 for 2026-05-30 50266  odido      Overcast
    'c17cc0342341e620ddb8a832b58b650b7be20393', // 2026-06-01 for 2026-05-30 12876  scaleway   ktor-client
    'd20882d33f5283142ac6eb7c24fb395636b9e69f', // 2026-06-01 for 2026-05-30 132420 e2e        Chrome, Edge, Firefox
    '0701b3a789732c6acb6d22a08ad59976d94043da', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '10ea3d6175920f974d62ee388d02699fad348974', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '1195bdcfec9a5dbfa2de2ddf2e47bf715848a36d', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '21d155bcd122df9f102414f44846ed44f4cd974e', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '4c074ae0677e3942c5e39b038974ca67a18ada86', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '518b5ce7bbbee9d36153394335da40f51a3443c9', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '683fcac7b40768ca62b832a9b67483878c82275a', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '6b923378c06f986b3d05bca49a671262bade04a3', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '778c2f6838e137a8a29d0b572abe6aa56d4dea24', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '78498b22935e93aca362d4a54804b41fece83128', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '82a15a1fe1316d5a98b6056984143312365d484f', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '831866efc4b5d340e8880f7cd84e7dfad99db9fb', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '8bc5ee016b1c3cb6010f2e5b5736f52b81dd8868', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '9725aa114ac0e4893f15563cb2c21c7acb206e13', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    'd8a486c1c9a417c25453a104bf49deed991a89e5', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    'da2fcd3fd199c8af05ba9e852994e300010e7798', // 2026-06-01 for 2026-05-31 57269  digispain  Overcast
    '75dc46c96c8d7ea75ec0bf25f9d1abc3e2a3534c', // 2026-06-01 for 2026-05-31 3352   telefonica Overcast
    '32fec81943297b261da11e135c3d67f8c0d73112', // 2026-06-01 for 2026-05-31 47790  mariusz    Overcast
    'afaa9487f3cebb75ea5f563319b250b3311f23ac', // 2026-06-01 for 2026-05-31 400618 prime      Chrome
    'd20882d33f5283142ac6eb7c24fb395636b9e69f', // 2026-06-01 for 2026-05-31 132420 e2e        Chrome, Edge, Firefox
    'd75df0fd8af2381d2c60e7aa4d2b3b8faa555091', // 2026-06-01 for 2026-05-31 16591  gfiber     Overcast
    '073b3a0fa348567762b04683a2324c4feeb3c875', // 2026-06-02 for 2026-06-01 13335  cloudflare Chrome
    '8cbe3ce5395ebcabd9851de6f2e0aa9644921e7a', // 2026-06-02 for 2026-06-01 13335  cloudflare Chrome
    '0f9044cfebf37fe9e0241b4446a34a21be06ac19', // 2026-06-02 for 2026-06-01 206352 connective Firefox, Chrome, Safari
    '4cf7698e19ffa6b254935f8b961dce2613be4464', // 2026-06-02 for 2026-06-01 57269  digispain  Overcast
    'b5dc71c3489ec2f3e5d913ad9f0cf91b29ef98fb', // 2026-06-02 for 2026-06-01 57269  digispain  Overcast
    '7b40f8e0cd01c7a20026e9b7b7938c3aa7f1feb6', // 2026-06-02 for 2026-06-01 132420 e2e        Firefox, Chrome, Safari
    'bee2787cae838b686519fadbb696b2b39e4e582e', // 2026-06-02 for 2026-06-01 19151  bbone      Overcast
    'c30ba7ac3e71dcdb27e11ed9db5a0254d52812ef', // 2026-06-02 for 2026-06-01 10031  websat     Firefox, Chrome, Safari
    'e70a02062832b527cb05e5b96e14ad2e731158a3', // 2026-06-02 for 2026-06-01 3352   telefonica Overcast
    'e8ff134973b406d600b38e8139996e233484225e', // 2026-06-02 for 2026-06-01 3352   telefonica Overcast
    'f02b3996519193764912976e86c3f69911753d31', // 2026-06-02 for 2026-06-01 47790  mariusz    Overcast
    '10f343269f52dd5f02a036217b9545bd93dae0f0', // 2026-06-04 for 2026-06-02 7018   att        Overcast
    '1c43787fcf86e420d66df11dd57fd176d789ef62', // 2026-06-04 for 2026-06-02 7922   comcast    DIFTCL-AnchorAudit/1.0 (+read-only; rate-limited)
    '1f30acfc52bb771706573f4d87892236e9368f1f', // 2026-06-04 for 2026-06-02 3352   telefonica Overcast
    '56bd6e5e80c95f7a9ce16f38a443cc05a14791eb', // 2026-06-04 for 2026-06-02 57269  digispain  Overcast
    '812c175af5f432aabbbbf4a10cb71761d4a7bc94', // 2026-06-04 for 2026-06-02 57269  digispain  Overcast
    'a067813b56d3c9d77b82cc22130b4d3ecc832a02', // 2026-06-04 for 2026-06-02 202767 futura     Overcast, AppleCoreMedia, PrestoCast
    'abbe952167234f13c010dff74ba3237dbb7f9760', // 2026-06-04 for 2026-06-02 5650   frontier   Overcast
    'be6e2324475f544cb711ab1f178ad0330a6db3a3', // 2026-06-04 for 2026-06-02 7018   att        Overcast
    'd5b36228aa91d9b8bfb17aa31540da1978b01bf7', // 2026-06-04 for 2026-06-02 15704  xtra       Overcast
    'f4d851c929645c3270dc3ee57a73aae66264d292', // 2026-06-04 for 2026-06-02 50266  odido      Chrome
    '1f30acfc52bb771706573f4d87892236e9368f1f', // 2026-06-04 for 2026-06-03 3352   telefonica Overcast
    '55139c0e7c92d553ea25bdd98953b4c3777a0493', // 2026-06-04 for 2026-06-03 3209   vodafone   Overcast
    '5c32efe3bf6285d71c11b84f282d203dff3eb277', // 2026-06-04 for 2026-06-03 57269  digispain  Overcast
    '812c175af5f432aabbbbf4a10cb71761d4a7bc94', // 2026-06-04 for 2026-06-03 57269  digispain  Overcast
    'b3aa2013e8ab3015f8e30c439cf53ca2af512719', // 2026-06-04 for 2026-06-03 26832  rica       Chrome
    'c27111cc45fa8229eaa887feaeba8db158bff348', // 2026-06-04 for 2026-06-03 39351  31173      Overcast
    'd5b36228aa91d9b8bfb17aa31540da1978b01bf7', // 2026-06-04 for 2026-06-03 15704  xtra       Overcast, AppleCoreMedia, PrestoCast
    'fc798af453c1cb1bd978dfbdfe6aa2c3685be676', // 2026-06-04 for 2026-06-03 7018   att        swyxdotio-podcast-migration/1.0
    '0a06ea5a9c2e5a4b9864eaef680608634a50cf1d', // 2026-06-06 for 2026-06-04 10031  websat     Firefox, Chrome, Safari
    '354b4a145f6a91a69385d1460635fea3535b4a43', // 2026-06-06 for 2026-06-04 14061  do         Mozilla/5.0 (compatible; jamie-loader/1.0)
    '39c30f80b23002699361005f67627870f141e682', // 2026-06-06 for 2026-06-04 57269  digispain  Overcast
    '5214be30ce6a5fc802052e9ad6ba6ea01d357e81', // 2026-06-06 for 2026-06-04 57269  digispain  Overcast
    '872902677207fa82208bc4f2bdd68b4de2456abd', // 2026-06-06 for 2026-06-04 57269  digispain  Overcast
    'c3deb38338232dbd6c8093a307242eef66861d77', // 2026-06-06 for 2026-06-04 57269  digispain  Overcast
    'cabed40d3e598b11836b390b35f71d13db7fa728', // 2026-06-06 for 2026-06-04 57269  digispain  Overcast
    '433e091cc5e0237c1936736e9364b1ab83afd9ce', // 2026-06-06 for 2026-06-04 56048  chinamobile Chrome
    '4b1e8ec3f439e290b1c4c03535c9d6be128fdc3e', // 2026-06-06 for 2026-06-04 11664  techtel    Chrome
    '686de14b0c037ba44c5745ed34ec30072f590076', // 2026-06-06 for 2026-06-04 31615  odido      Overcast
    '6e7d827ca0190836d79d3e48c0fcff13737ecb7b', // 2026-06-06 for 2026-06-04 4808   unicom     Chrome
    '912b8c7d84e5a547ec8eb693b0f076b357f281cd', // 2026-06-06 for 2026-06-04 4808   unicom     Chrome
    'cb5909de090c8957a8cdcdefd5f950d2dbbf09d3', // 2026-06-06 for 2026-06-04 33915  vodafone   Overcast
    'e4b64226d7cbb1529b75d9afb30e4dd5bcec5550', // 2026-06-06 for 2026-06-04 213541 wstelecom  Chrome, Safari, Firefox
    '01849bddc7cf8c6cec27ac02ae23e50c8ba70493', // 2026-06-06 for 2026-06-05 136907 huawei     Chrome, Firefox
    '0b9e35d69607a0408a20bb18dd31e5df8c3fb127', // 2026-06-06 for 2026-06-05 136907 huawei     Chrome, Firefox
    '0ed1d8bcb4ec5db1e101dffafbbb884c98f77e61', // 2026-06-06 for 2026-06-05 136907 huawei     Chrome, Firefox
    '1295b57c51046a8ba2c29fe93f333b1c9694f99b', // 2026-06-06 for 2026-06-05 136907 huawei     Chrome, Firefox
    '15e1a69ce4da74e428ebad1bb00f3d9b4028ccae', // 2026-06-06 for 2026-06-05 136907 huawei     Chrome, Firefox
    '06d2d3f454ca051dd9915aea02b13179284bd832', // 2026-06-06 for 2026-06-05 57269  digispain  Overcast
    '872902677207fa82208bc4f2bdd68b4de2456abd', // 2026-06-06 for 2026-06-05 57269  digispain  Overcast
    '0b8d73bd2dded4b42dda7ff2ce7e65e693c4edb9', // 2026-06-06 for 2026-06-05 213541 wstelecom  Chrome, Safari, Firefox
    '28dfa5c00eabf041462a808da03db279780da3e0', // 2026-06-06 for 2026-06-05 213541 wstelecom  Chrome, Safari, Firefox
    '7eeebb12164a7694ae8028be4e09fcf08b591afb', // 2026-06-06 for 2026-06-05 213541 wstelecom  Chrome, Safari, Firefox
    'fdfd15c66788917a65a537c4eedd75b30fc4a67b', // 2026-06-06 for 2026-06-05 213541 wstelecom  Chrome, Safari, Firefox
    '1f090eb7015ffc77a5d2e718cc3856de213a44dd', // 2026-06-06 for 2026-06-05 207990 hostroyale Chrome, Safari, Firefox
    '2c0aea3e4a47e4fac51a4f30741ea94903a148d0', // 2026-06-06 for 2026-06-05 207990 hostroyale Chrome, Safari, Firefox
    '789669f6c7c0f0be3728807d8cc019274dc56cc5', // 2026-06-06 for 2026-06-05 207990 hostroyale Chrome, Safari, Firefox
    '42874e72fb1c326f09b0adc93b386b2f241e929f', // 2026-06-06 for 2026-06-05 199527 uabbite    Chrome, Safari, Firefox
    '686de14b0c037ba44c5745ed34ec30072f590076', // 2026-06-06 for 2026-06-05 31615  odido      Overcast
    '8f309afaf97890601f5cfb33875f7d3cdb363db4', // 2026-06-06 for 2026-06-05 210528 ???        Chrome, Safari, Firefox
    'beaa2f788da69197ce4dc423e0ef9a403437d611', // 2026-06-06 for 2026-06-05 4213   krypt      Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '45284fb271e9597eb63175077a8e0a84cf15e902', // 2026-06-07 for 2026-06-06 136787 packethub  Overcast
    '64ff97cf21d8e42c4bad2f00b4c9bee20ee0bdda', // 2026-06-07 for 2026-06-06 57269  digispain  Overcast
    '6a8a084b2afc6182a1e88573a8574b5322639439', // 2026-06-07 for 2026-06-06 50266  odido      Overcast
    'a1029c343cbf4578949d4c1dde4494e5cf4df703', // 2026-06-07 for 2026-06-06 27895  nucleo     Spotify, Chrome
    '7cd08bd5ca77216c03435d2abe96fd221afb6012', // 2026-06-08 for 2026-06-07 57269  digispain  Safari
    '829893c9cd0027c829fe81f6310d6a4925d36d29', // 2026-06-08 for 2026-06-07 57269  digispain  Safari
    '8a1704ea73046e2f4e49e881127c0819a3b44683', // 2026-06-08 for 2026-06-07 3352   telefonica Overcast
    'a8da4827501db48d73562847324107b73fc82b9b', // 2026-06-08 for 2026-06-07 30600  metronet   PodCruncher
    'a90030b54c18a3e41c4fef4c480b67a4b19ba7df', // 2026-06-08 for 2026-06-07 136787 packethub  Safari
    'b94661e2d43c0a6f2b437f0ae96077ec2dc61b49', // 2026-06-08 for 2026-06-07 57269  digispain  Overcast
    '169bad38e94adddd84cc4d877cf3650f0e7157f2', // 2026-06-09 for 2026-06-08 4808   unicom     Chrome
    '18934aad6e1dd28de9499c025c8750867bfe62a8', // 2026-06-09 for 2026-06-08 15704  xtra       Safari, Pocket Casts
    '291daff47aaf6376a026f8fdb67eada5e8a147b2', // 2026-06-09 for 2026-06-08 136907 huawei     Chrome, Firefox
    '867150874bb12449ca7662d9b9af523d5c8149ab', // 2026-06-09 for 2026-06-08 136907 huawei     Chrome, Firefox
    '67f37842fc15a4355387468244e80f656e7f83c9', // 2026-06-09 for 2026-06-08 14618  amazon     Java-http-client/21.0.11
    '785c48187013d41de20b713d6eb0f15a86515320', // 2026-06-09 for 2026-06-08 209910 ditt       Safari
    '9a9f0b01486631c72641ff4128ef3225e1404531', // 2026-06-09 for 2026-06-08 57269  digispain  Overcast
    '17a87f60864db83a8862ba5d84c3eb055a6ba465', // 2026-06-10 for 2026-06-09 24560  bharti     Chrome
    '48697aa5d01b0c8c9582aa0db94cc74d54a61216', // 2026-06-10 for 2026-06-09 47790  netfala    Overcast
    '9c67945967c44671e6848ab4662e4fe2d9538670', // 2026-06-10 for 2026-06-09 4808   unicom     Chrome
    'ccc8cb695f54e329e7ed00cc0cbdd172ff37eea7', // 2026-06-10 for 2026-06-09 6830   liberty    Overcast
    'e16881ac7995cb717e716ac0e14c3664c35b0fc4', // 2026-06-10 for 2026-06-09 13415  firstdigi  Chrome
    '984c8ec3f22ae6757ed2ca237ae021f62287d454', // 2026-06-11 for 2026-06-10 151390 rutilea    Chrome
    'c1125976a594d5e8f2c27fe5aca4049824be6a62', // 2026-06-11 for 2026-06-10 6830   liberty    Overcast
    'd95a2164c5c725b1a10d253ab009c32deca0b1ea', // 2026-06-11 for 2026-06-10 16509  amazon     The Podcast App
    '49e5d9062d724875b7c7b237d4851f7d64adcd01', // 2026-06-12 for 2026-06-11 14593  spacex     Chrome
    '5b53a728da5669b0e7741e51d9fbeb83c77303dd', // 2026-06-12 for 2026-06-11 7922   comcast    Mozilla/5.0 (X11; Linux x86_64) AeVox-research/0.1
    '2c4a014cf22b6d207e5c12450396afefe3672218', // 2026-06-13 for 2026-06-12 15997  intelligent Overcast
    '39b6f07ca7f87ac7b68af75e2e3582faf974e26a', // 2026-06-13 for 2026-06-12 400238 pieg       Chrome
    '696010f5309f7abbf7cb5d2e52fab38120303976', // 2026-06-13 for 2026-06-12 7018   att        Overcast
    'b1216f5c8f07dd1c101c9cdd4001622f7c44a7af', // 2026-06-13 for 2026-06-12 6830   liberty    Overcast
    'd9fe76bdebc0e7fdd72032540cf8cf38d25dc265', // 2026-06-13 for 2026-06-12 10796  charter    Overcast
    'f33267b1c525fca7d9f013e5f1014e52004c8b8d', // 2026-06-13 for 2026-06-12 16591  gfiber     Overcast
    '532194ea0eef2fb2448b4fd435275cff24b9499d', // 2026-06-14 for 2026-06-13 7922   comcast    Overcast
    '5bf0d7428bdb48e4c8ed80bd77a3c10d777de3c0', // 2026-06-14 for 2026-06-13 7922   comcast    Overcast
    '87cf2857c5bfdd7480b80db4e884dd3758448013', // 2026-06-14 for 2026-06-13 7922   comcast    Overcast
    '2d118ede9063de632a43d2b8e37930ed58b75d98', // 2026-06-15 for 2026-06-14 6830   liberty    Overcast
    '3d5fdce4994b8add57f4b124c69eb439bd57369e', // 2026-06-15 for 2026-06-14 7018   att        Overcast
    'a0222400f9e53e9cb8103a6294a42561893a26bd', // 2026-06-15 for 2026-06-14 6830   liberty    Overcast
    '19512e158824136af0e8e19558f7de1ed88b8f92', // 2026-06-16 for 2026-06-15 7922   comcast    Overcast
    '83f3ca6a6c709a0daa7c06cdcfa996de87ae10e5', // 2026-06-16 for 2026-06-15 6830   liberty    Overcast
    'af4f43040332923714147a1f16494318969ca0a7', // 2026-06-16 for 2026-06-15 20001  charter    Overcast
    '1390e99ef1b9cff01d409e7f69c20873dd6cfe4b', // 2026-06-17 for 2026-06-16 15169  google     GoogleOther-Video/1.0, Googlebot
    '77f9053b9bc3c7ec7e7cc224e2210feef930a5c2', // 2026-06-17 for 2026-06-16 15169  google     GoogleOther-Video/1.0, Googlebot
    'fdb4e18c9205d18387a86e204965e3fae328ba6b', // 2026-06-17 for 2026-06-16 15169  google     GoogleOther-Video/1.0, Googlebot
    '6076f94f0342596cbdd530e1e32ea6471ec8cb43', // 2026-06-17 for 2026-06-16 6830   liberty    Overcast
    'af9f17d58c420c3f05e3809f22818bfa5391080e', // 2026-06-17 for 2026-06-16 47790  netfala    Overcast
    'bddfb2040e3a26c46e9bb787c71d1550143d1c2a', // 2026-06-17 for 2026-06-16 50266  odido      Overcast
    'fc0394468a22681af1e8b7f081a91f46de7d270f', // 2026-06-17 for 2026-06-16 7018   att        Overcast
    '1f28124beea50239c70311b0de40e00c8428f90c', // 2026-06-18 for 2026-06-17 9141   p4         Overcast
    'b6664db361eb6ddfc2ddf67812ea23c1af55603c', // 2026-06-18 for 2026-06-17 7018   att        Overcast
    'eb29c3026638714651c914d3ae4eb2ad36759fe3', // 2026-06-18 for 2026-06-17 20001  charter    Overcast
    '126970e07ec7adc828b6491102dff936dcd9d021', // 2026-06-19 for 2026-06-18 202779 evobits    Chrome
    'c31207aa12f90895966b9527dbec09bb5b62466b', // 2026-06-19 for 2026-06-18 9141   p4         Overcast
    '922229fef5684cea70b239b55b3337c55064b9d3', // 2026-06-20 for 2026-06-19 12876  scaleway   Ktor (kotlin)
    '999aa8f65c9d88672d933c8b59631d70ba13b1bf', // 2026-06-20 for 2026-06-19 30600  metronet   PodcastArchive/1.0
    'c5891ee4dee685c1e69ec2a5e7db112164cbd022', // 2026-06-21 for 2026-06-20 24560  bharti     Firefox, Chrome
    '54aa9576aa9c6018ed56a6a34be46300a6d40426', // 2026-06-22 for 2026-06-21 399282 connext    Overcast
    '5d3ad726eaf4aebfeef79e9fec8d93ac579ff6d5', // 2026-06-22 for 2026-06-21 16276  ovh        Firefox
    '66ef77375ff661c3eb148a30a5673c6fae07e96c', // 2026-06-22 for 2026-06-21 16276  ovh        Firefox
    'c5a9d1329db62a0aa7134ef1abe2975caa3e7275', // 2026-06-22 for 2026-06-21 208348 domynet    Firefox
    'f2babdd59bb618853b35b5592264ea36f83b06b7', // 2026-06-23 for 2026-06-22 12876  scaleway   Ktor (kotlin)
    '42ac3e130c025458f9c83bbf841905922b6fccba', // 2026-06-24 for 2026-06-23 7018   att        Overcast
    'a89d5a63723e7f613f56f172b0c4ab9ef95e4579', // 2026-06-24 for 2026-06-23 701    verizon    Overcast
    'd91528c8036cd77c26b4b073a89b6b4700e04fed', // 2026-06-24 for 2026-06-23 803    sasktel    Pypodder
    '5a1c49bceabdffa83ef311201d2c25c6195a9dad', // 2026-06-25 for 2026-06-24 701    verizon    Overcast
    'f2ec7559a542f3246c26f27344feb548a27845a8', // 2026-06-25 for 2026-06-24 399439 mitchell   Edge
    'f3186545606e380c3231953edf451e78b243c760', // 2026-06-26 for 2026-06-25 20055  wholesail  Apple Podcasts, Overcast, Downcast
    '071570af78c615ed58ad41cebefe45e7b51ec325', // 2026-06-27 for 2026-06-26 62610  zenlayer   Chrome
    '831e44cf5715336600beb91229c93f6f4344e5cb', // 2026-06-27 for 2026-06-26 701    verizon    Overcast
    'babdd51530206a7ce5aedda1e4bb92cc89595279', // 2026-06-27 for 2026-06-26 62610  zenlayer   Chrome
    'c1d361c60745885b5d8cc17fd40213819cda2e1e', // 2026-06-27 for 2026-06-26 7018   att        Overcast
    'cfff9b023161b5d202295d1c7a9cd83ca348c905', // 2026-06-27 for 2026-06-26 7018   att        Overcast
    'da369c3b1e5d29d90e94bc62768164a05f18b6b8', // 2026-06-27 for 2026-06-26 62610  zenlayer   Chrome
    '042b68efc29c63bfeee80b3ebce99016e68c5a5a', // 2026-06-28 for 2026-06-27 62610  zenlayer   Chrome
    'bfe08c4cdccb9ba8cd93acb3fdc5b0a5a8fd6a65', // 2026-06-28 for 2026-06-27 62610  zenlayer   Chrome
    '9fadd35000724dc7fa82cfcc9dc9c73ade9c19e0', // 2026-06-28 for 2026-06-27 137409 gsl        Edge
    'b776719dcda22212ccec8ea1110775dc5866641e', // 2026-06-28 for 2026-06-27 3292   tdc        Mozilla Bot, Mozilla/5.0 (podcast-downloader)
    'd64d745e4e67b52a6a836e80c18696ded9050564', // 2026-06-28 for 2026-06-27 7018   att        Overcast
    'dd4e694f40b11f7f6bb69dcf48f2374d9b75459c', // 2026-06-28 for 2026-06-27 701    verizon    Overcast
    '491ff342dff6f78d0fb6a44d68b58c765c39c7ba', // 2026-06-29 for 2026-06-28 5645   teksavvy   Overcast
    '65b5fc61e6c8a9fbdd66523afb0453d66706a9f1', // 2026-06-29 for 2026-06-28 701    verizon    Overcast
    'eb3380e8a8ee2ce2b1a0dfecf3dd6bff59e968af', // 2026-06-29 for 2026-06-28 7992   cogeco     Overcast
    '10edb06bc3e45cfc06baec7754e59de9e2e93dee', // 2026-06-30 for 2026-06-29 48602  connect    Chrome
    '72307c55e367affa722111d108ab432ed92c8274', // 2026-06-30 for 2026-06-29 3308   telia      Chrome
    'b72c8636dee1be94798d4657f53095f626083725', // 2026-06-30 for 2026-06-29 13335  cloudflare Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 [client-ip-hash:9601454f85ba32b2fc093fa3c9ae5ad1e50fe07e73cc397e937cdd529fbd7362 country:US city:Los Angeles region:California metro:803]
    'fa417f3218133aa669770ecb10726b55cf49f998', // 2026-06-30 for 2026-06-29 701    verizon    Overcast
    'ee176cf0c1eece1ae36aad40543006df50167ea7', // 2026-07-01 for 2026-06-30 701    verizon    Overcast
    '0d3a9146fd428b05ae2dcd61974e27630e97276e', // 2026-07-02 for 2026-07-01 62610  zenlayer   Chrome
    '6cba9814afbe0af59c9f32f578f86a0a1a642868', // 2026-07-02 for 2026-07-01 62610  zenlayer   Chrome
    '31a390946d8fcfde4866a654481a028c82d4db7a', // 2026-07-02 for 2026-07-01 3209   vodafone   Overcast
    '34f8611a378d19a1da5da283b6d9737c18b341a9', // 2026-07-02 for 2026-07-01 20412  clarity    Overcast
    '5a34c2e215c48eeb8f9cb59b3e989a9afc5012b1', // 2026-07-02 for 2026-07-01 20412  clarity    Overcast
    '390cffa65e52952aa7e8a33981221b000b700f65', // 2026-07-02 for 2026-07-01 701    verizon    Overcast
    '4207af7291e899d992a25a1766b6b23f492e0216', // 2026-07-02 for 2026-07-01 12876  scaleway   Ktor (kotlin)
    'fce0eada0692f95de43500eb37754d462a767cb0', // 2026-07-02 for 2026-07-01 12876  scaleway   Ktor (kotlin)
    '440459a224b8a4ddc67b09b420225dc355fe2bfb', // 2026-07-02 for 2026-07-01 803    sasktel    Pypodder
    '7534754254867e158871b61e734684233b303454', // 2026-07-02 for 2026-07-01 4213   krypt      Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '7c99919de9e2748b35466de717a0150b411a34c3', // 2026-07-02 for 2026-07-01 19151  bbone      Overcast
    '815b4c4f203f154447a73e1878610dd99fcba19e', // 2026-07-02 for 2026-07-01 3308   telia      Chrome
    '867b9c871926170c91bca46c333f1f1f62e48531', // 2026-07-02 for 2026-07-01 3352   telefonica  Overcast
    'af7b671e48165d0dadc62e147356c3d571e9091a', // 2026-07-02 for 2026-07-01 3352   telefonica  Overcast
    'b154dd8e423b23341d5b03a88c220d6022923a67', // 2026-07-02 for 2026-07-01 7018   att        Overcast
    'c18ff5bbbd9f4c130b0b2cb7e6fa1f750a3247fb', // 2026-07-02 for 2026-07-01 7018   att        Overcast
    'e00e8daffa4efcf0dcfe0b48c1eb189a4c429ba4', // 2026-07-02 for 2026-07-01 7018   att        Overcast
    'c1ef6d1745ba3b0213cc4b7ed2e6fde0687134c5', // 2026-07-02 for 2026-07-01 20412  clarity    Overcast
    '2efd4051f020f67deb6bc0dfe062691da596df2e', // 2026-07-03 for 2026-07-02 7018   att        Overcast
    '45ce01df011b6c62ff564be4c6aa49d019b42d36', // 2026-07-03 for 2026-07-02 701    verizon    Overcast
    'edcaceb0d312835018a6432844172b13d653ec39', // 2026-07-03 for 2026-07-02 701    verizon    Overcast
    '49d5eb9268331594984a196473b8858f0fe3170d', // 2026-07-03 for 2026-07-02 7018   att        Overcast
    '75853916cfd8a3b4791de52f325ed4e1487da1a5', // 2026-07-03 for 2026-07-02 7018   att        Overcast
    '80d58d21c8d1568597ba35c3a377b07be7184fa5', // 2026-07-03 for 2026-07-02 7018   att        Overcast
    'b737332f04dc85e67951c6e30e1c0262f5e0ef36', // 2026-07-03 for 2026-07-02 7018   att        Overcast
    '59d7e980365df9310e9deffda9997f7700c0b43a', // 2026-07-03 for 2026-07-02 62610  zenlayer   Chrome
    '90cfc5e04cd93797abbf48b30640b2f163eac8dc', // 2026-07-03 for 2026-07-02 62610  zenlayer   Chrome
    '98170b5c233db581eda9abd23f28a374564d863a', // 2026-07-03 for 2026-07-02 62610  zenlayer   Chrome
    'db57efb123bf1f4dfafbb2d4c08da22ca9048bde', // 2026-07-03 for 2026-07-02 62610  zenlayer   Chrome
    'f121af0f3983b37689d83fc785e549c22a8d7931', // 2026-07-03 for 2026-07-02 62610  zenlayer   Chrome
    '7fb35820db4ca2dc54ff8dc8b26145cd98f6567d', // 2026-07-03 for 2026-07-02 21928  tmobile    Overcast
    'e2fe30011e1be5ddbcd4e3d4ca44d31869f0f0fb', // 2026-07-03 for 2026-07-02 200521 ministerio Firefox
    '01d351af2a5ee355c11283775a88577fda221c8e', // 2026-07-04 for 2026-07-03 21928  tmobile    Chrome
    '0c4fcb3864febfe661c5afc1267a1920185a4ee3', // 2026-07-04 for 2026-07-03 20001  charter    Overcast
    '0ce3d516db5469464d8a5826384d17c405f7262f', // 2026-07-04 for 2026-07-03 20412  clarity    Overcast
    '387fef15c672167058e720261bc1648e8a2eba35', // 2026-07-04 for 2026-07-03 9141   p4         Overcast
    '400b8387f9f683ba0be93b5b04091b5fff0ad047', // 2026-07-04 for 2026-07-03 4808   unicom     Chrome
    '5e37d6955ccbd1e7f87a30087622bcd3003b6778', // 2026-07-04 for 2026-07-03 701    verizon    Overcast
    '7950e1a3c0bdf0652f7ed203efaefc4b38825369', // 2026-07-04 for 2026-07-03 701    verizon    Overcast
    '69b314fa94d9e04889665879c2e9c4e0dbfb811f', // 2026-07-04 for 2026-07-03 62610  zenlayer   Chrome
    '7984b8f7339d8fe7c69462ec1aa16baa1fed9db3', // 2026-07-04 for 2026-07-03 21859  zenlayer   Chrome
    '7602524658c8bef033114b624c4cb31411162ad4', // 2026-07-04 for 2026-07-03 15997  intelligent Overcast
    'f41c45eda6965a79f273e8c9f6023f6f44077761', // 2026-07-04 for 2026-07-03 3209   vodafone   Overcast
    '07be7c5fb62350a10e06bf72f5e841fa0a114ebb', // 2026-07-05 for 2026-07-04 701    verizon    Overcast
    '1ba6a02ba1a2e5f0f190f70e9850b01f1460055a', // 2026-07-05 for 2026-07-04 47583  hostinger  fedcom-capture/1.0
    'a35b91553cd6205ab04ab0801d6623539227f585', // 2026-07-05 for 2026-07-04 62610  zenlayer   Chrome
    'cac1a3c647d91e140f2bcafde9c9393132bb1fb7', // 2026-07-05 for 2026-07-04 62610  zenlayer   Chrome
    'e79454a7a1378db072189efd977f50fbb5b82ca0', // 2026-07-05 for 2026-07-04 3209   vodafone   Overcast
    '3559c767b97a1f769f032f08de060b95885b3630', // 2026-07-06 for 2026-07-05 13335  cloudflare Chrome
    '76bffc155268b00bcdb50b9d39036777c417239c', // 2026-07-06 for 2026-07-05 3209   vodafone   Overcast
    'b5ef3120c6e5285fbd22e8999a4faa2d068af092', // 2026-07-06 for 2026-07-05 701    verizon    Overcast
    '027b18e3a8daebeefe6fe547c1a0eac09ed89951', // 2026-07-07 for 2026-07-06 62610  zenlayer   Chrome
    'baefeebdafa039d23c2eebee81deb805429add2b', // 2026-07-07 for 2026-07-06 62610  zenlayer   Chrome
    '4262460010637557299ab2cd72c77f07794333b4', // 2026-07-07 for 2026-07-06 50266  odido      Overcast
    '480e9ef6022720092d954aed185984f2eab08e27', // 2026-07-07 for 2026-07-06 25776  okla       Chrome
    '49d3b6cea92279c727d856704e05a29ebb4a72ba', // 2026-07-07 for 2026-07-06 7018   att        VLC media player
    '644866355a34aaf4403aad8cffac79d03402ba67', // 2026-07-07 for 2026-07-06 7922   comcast    Overcast
    '951bde792f21307427c576fc1dd7a2f32d93f90e', // 2026-07-07 for 2026-07-06 9141   p4         Overcast
    '027b18e3a8daebeefe6fe547c1a0eac09ed89951', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    '278019eb0683e09c20f209aa84e2d221d6c9a5f1', // 2026-07-08 for 2026-07-07 7018   att        Overcast
    '3cf0e94be44a24a3e319df96c182a0a99a7ba011', // 2026-07-08 for 2026-07-07 12271  charter    Overcast
    '467ac97d7361ca6b8da7fe1f474c60f859111781', // 2026-07-08 for 2026-07-07 701    verizon    Overcast
    '9bcd47e1e2104d26844f7a583fc83d927837046c', // 2026-07-08 for 2026-07-07 701    verizon    Overcast
    'b4c141425595f73d32ceb2042b4f0049943fc2d7', // 2026-07-08 for 2026-07-07 701    verizon    Overcast
    'ef31ee3affb1bab5857b950e7a68a12dfa8a514e', // 2026-07-08 for 2026-07-07 701    verizon    Overcast
    '480e9ef6022720092d954aed185984f2eab08e27', // 2026-07-08 for 2026-07-07 25776  okla       Chrome
    '4f46bededb92347d03dca62b76a32931c556f069', // 2026-07-08 for 2026-07-07 21859  zenlayer   Chrome
    '60c0277d45d289459594fedc9c57006bc217c009', // 2026-07-08 for 2026-07-07 3356   level3     Overcast
    '83c68daca394d8994989f655fe4814f37d774f92', // 2026-07-08 for 2026-07-07 3209   vodafone   Overcast
    'a18d2ab9e05094b1cc5b6c5736e183fc4151b270', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    'baefeebdafa039d23c2eebee81deb805429add2b', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    'd23cec8f5235124fb2e08b8a9b6db3fe0cf2c322', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    'd31be6f0ce2b8984b84367ef640bd507691f7971', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    'f10d7a7b784e2e2b3ab7fe9659ae9cec90c5249d', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    'f6223d8acb5e9044e00900b598aaea8d0b6826b9', // 2026-07-08 for 2026-07-07 62610  zenlayer   Chrome
    '0a8951a0fb0afbd57bdae8244faa1d5d33b10410', // 2026-07-09 for 2026-07-08 48602  connect    Chrome
    '0f78c7280b2a5a9a7f85f34fe706d981cf78d71c', // 2026-07-09 for 2026-07-08 7018   att        Safari, Chrome
    '1de1bf62c2dec7238a06a07120d1af6e98be6e4c', // 2026-07-09 for 2026-07-08 7018   att        Overcast
    '205a03c524457efcd5159bfd23c1b8b7c9142a34', // 2026-07-09 for 2026-07-08 7018   att        Overcast
    '384a2d7427ae168575cf406aa07294a74043f20c', // 2026-07-09 for 2026-07-08 7018   att        Overcast
    '4998d32bc6d706181d87f467900848f2c2de654b', // 2026-07-09 for 2026-07-08 7018   att        Overcast
    'e11b1e5784e3852c398ed6f9b5fbe2ff7d7523e2', // 2026-07-09 for 2026-07-08 7018   att        Overcast
    '109d953640a6a44eb027dbf47043df77fe054bf3', // 2026-07-09 for 2026-07-08 3209   vodafone   Overcast
    '1d416b5b7534ae4f2350a86db6644c17291bff99', // 2026-07-09 for 2026-07-08 32489  amanah     Overcast
    '3e045c03197f3cd0c121eb292bb3136c60e6af79', // 2026-07-09 for 2026-07-08 701    verizon    Overcast
    'a3499d68e9380edac03256e9f5e2a56c549fe534', // 2026-07-09 for 2026-07-08 400238 pieg       Chrome
    'a7d4b6de3446b5f8b18ffb4be971fd93228efb95', // 2026-07-09 for 2026-07-08 132420 e2e        AIOHTTP, Chrome
    '15022930666af31826379b4a794184ff8b669888', // 2026-07-10 for 2026-07-09 3209   vodafone   Overcast
    '30d2900d649bfaecbe49ed44526d1842f3802c09', // 2026-07-10 for 2026-07-09 3209   vodafone   Overcast
    '66a7f6254a835c60b98d57f8afeecad71536fec1', // 2026-07-10 for 2026-07-09 3209   vodafone   Overcast
    '7126dd9c77e07c1ee237e664462275fae9a58edc', // 2026-07-10 for 2026-07-09 701    verizon    Overcast
    'ad24d9ff7dffcd9fb8ddf7136f796be3e88bcb1a', // 2026-07-10 for 2026-07-09 701    verizon    Overcast
    'c1f0e327af8e9cbd9f0c2395e249f3572465c917', // 2026-07-10 for 2026-07-09 701    verizon    Overcast
    'cceb547e198f7cd0eb6753e22736301394ec4a98', // 2026-07-11 for 2026-07-10 3209   vodafone   Overcast
    'e676a48b344c04f0fcdf4522f3d2055edecbf7ef', // 2026-07-11 for 2026-07-10 19108  optimum    Overcast
    '0445270bc3a640149e1138264b1a5a9a470937ac', // 2026-07-12 for 2026-07-11 701    verizon    Overcast
    'b956742e08bb588440eba234f23852023879493c', // 2026-07-12 for 2026-07-11 701    verizon    Overcast
    'dca35c54d7d74d4d588477b3ab84821f357c6052', // 2026-07-12 for 2026-07-11 701    verizon    Overcast
    '65ed22d81d2faa459279d886f31e90d64c962aa8', // 2026-07-12 for 2026-07-11 3352   telefonica Overcast
    '072dc50ac2e011609741e3811f9143d2447977b9', // 2026-07-13 for 2026-07-12 14618  amazon     Mozilla/5.0 (compatible; TrimBrain/1.0; +https://trimbrain.ai)
    '79924d2123d6f74cc9465fc95177ee429fc70f07', // 2026-07-13 for 2026-07-12 3209   vodafone   Overcast
    'b15344954edd291674c4791dcd791a9ae910dea2', // 2026-07-13 for 2026-07-12 701    verizon    Overcast
    'd35932b3aa6ca7094c85ac88a837c3506c714111', // 2026-07-13 for 2026-07-12 6128   cablevision Edge
    '11180da21d26e8f66f56f4c48990fb92c0e367d0', // 2026-07-14 for 2026-07-13 7018   att        Overcast
    '53dee38efebf3b1a428b722e5bf735af3e30acf1', // 2026-07-14 for 2026-07-13 33915  vodafone   Overcast
    'c445640142224d8f3b62ab33e51b19fcea2abd66', // 2026-07-14 for 2026-07-13 24560  bharti     Chrome
    'ca7814e8fab5fcb244a4fd23371070d15fc49e87', // 2026-07-14 for 2026-07-13 701    verizon    Overcast
    'f84a6bca19a584c8c7459763d561511fed09273a', // 2026-07-14 for 2026-07-13 16509  amazon     Ktor (kotlin)
    '31a8c68e145f9b694d776bfbdd0f656135241c6a', // 2026-07-15 for 2026-07-14 7018   att        Overcast
    '53dc3dc2c384ba35dd5178f67f9c32234a81fae1', // 2026-07-15 for 2026-07-14 701    verizon    Overcast
    'b4e2e10ac26a721ccacf8ab9d742e587efbaddf2', // 2026-07-15 for 2026-07-14 47790  netfala    Overcast
    '8fdeea54e5208e1ca2302489aeef02f79fbe033b', // 2026-07-16 for 2026-07-15 40785  omniva     Chrome
    'bed98756328d7228cb1c55a8f94767be0736f02b', // 2026-07-16 for 2026-07-15 701    verizon    Overcast
    'd24de28cc6db5904c6230f9ba278bb0c99c97842', // 2026-07-16 for 2026-07-15 5617   orange     Overcast
    '27929f6a5082168d84435c71c258eaa50d3b9b10', // 2026-07-17 for 2026-07-16 7018   att        Overcast
    '7319bd56d90f65ab102a80f68e6611dd9a9e881c', // 2026-07-17 for 2026-07-16 803    sasktel    Overcast
    'cba0959ae4e25d9975b85847b17ee6405d466554', // 2026-07-17 for 2026-07-16 701    verizon    Overcast
    '06b50738ffbc051c25574be1cb36969f1c13633f', // 2026-07-18 for 2026-07-17 16276  ovh        GladiaPodcastScraper/2.0-rs (+https://gladia.io; research dataset)
    '86f403ceb1ca6f72cf39daa590089aab6ec29287', // 2026-07-18 for 2026-07-17 3352   telefonica Overcast
    '3aa7a9524d984a899a839eb54f8bd296128fbbdf', // 2026-07-19 for 2026-07-18 701    verizon    Overcast
    'a6f88e07e81653b149b9b243417126805853a73d', // 2026-07-19 for 2026-07-18 20412  clarity    Overcast
    '09ebe7fb2f2a3bbdd74090b616cc0dea2e2e49b7', // 2026-07-21 for 2026-07-20 16509  amazon     Ktor (kotlin)
    '2516b1497a6ff6193d7dd7a98a8d83740103dcdf', // 2026-07-21 for 2026-07-20 701    verizon    Overcast
    'cf0311b895267cf0c0cfbd4f0577be9082608e48', // 2026-07-21 for 2026-07-20 7018   att        Overcast
    '0aebab9768651c34e76752351cc28127b10d1822', // 2026-07-22 for 2026-07-21 24560  bharti     Chrome
    '5805cd97eafc169357933f1df54a527166201008', // 2026-07-22 for 2026-07-21 16509  amazon     spotify-tech-podcast-discovery/1.0
    '820916a425d828803b1dfd7343c152150df07989', // 2026-07-22 for 2026-07-21 202779 evobits    Chrome
    'ad94c7f03c694615be99c1a53654ce6158935723', // 2026-07-22 for 2026-07-21 202779 evobits    Chrome
    'b69414b21de468a8e6bf42b784eb83f0c57d7c78', // 2026-07-22 for 2026-07-21 7018   att        Chrome
    '905bb63335f966f6b4dba6293e52946ca1aff79a', // 2026-07-22 for 2026-07-21 396982 google     moonshine-podcast-crawl/1.0 (+https://podcastindex.org)
    'b61f3e1c2b166739dca78257a28cd695e139b277', // 2026-07-22 for 2026-07-21 396982 google     moonshine-podcast-crawl/1.0 (+https://podcastindex.org)
    '38709b79654307e060efe3cc8954ed6094dc2d9d', // 2026-07-23 for 2026-07-22 701    verizon    chrome
    '469ed44cfe2863cbb9feed10eece85ac419391cd', // 2026-07-23 for 2026-07-22 24560  bharti     Chrome
    'c06ee1fa9a5e37d2eef7583ef43ae7e6118f27d2', // 2026-07-23 for 2026-07-22 26832  rica       Chrome
    '11af1aa785527b48bddae03de5f7788dc2eb769d', // 2026-07-24 for 2026-07-23 3209   vodafone   voiceai-harvest/0.2 (jeremy@hi-desk.de)
    '1445ec4a078b909afb81806101b5e510120ad020', // 2026-07-24 for 2026-07-23 701    verizon    Overcast
    '2cd4109a7d147c8f3cd8cf905af2bfbc9e1d8d69', // 2026-07-24 for 2026-07-23 20412  clarity    Overcast
    '482ebf6df561b565f02c16eda15afa8db4917e89', // 2026-07-24 for 2026-07-23 24560  bharti     Chrome
    '67076aa4e5371f5deaa1a7ef87c69db304850103', // 2026-07-24 for 2026-07-23 701    verizon    Firefox
    '74f6485775d2111ea46df7dfcf0b9a1228575d0f', // 2026-07-24 for 2026-07-23 20412  clarity    Overcast
    '9fd0b180d9ed238c850409be6915aa5bf1fac842', // 2026-07-24 for 2026-07-23 62240  clouvider  Overcast
    'e58eb0bad22ad5d044e239d3669bf9744c25101a', // 2026-07-24 for 2026-07-23 62240  clouvider  Overcast
    'a3d0ae3d2a1ffc47bdb25bd173792ff63ab12207', // 2026-07-24 for 2026-07-23 9443   vocus      Overcast
    'c9016012dad5bc98877974442c2af35c5274baa6', // 2026-07-24 for 2026-07-23 20412  clarity    Overcast
    'dd1eea488fdc18144363dd690157786eeb85a134', // 2026-07-24 for 2026-07-23 140641 yotta      Mozilla/5.0 (podcast-fetcher), proc-data-podcast-downloader/1.0
    'e76ecefbd835afd879d4cbf3abbaa87531b7c39b', // 2026-07-24 for 2026-07-23 6167   verizon    CastBox
    '568b3415dbc9c2914542d7e260a7e84f5f0bebdf', // 2026-07-25 for 2026-07-24 62240  clouvider  Overcast
    '7c68c1684117219e08fbb59b217903877e203d00', // 2026-07-25 for 2026-07-24 62240  clouvider  Overcast
    '89faf7f2106239cc8281258b089a9e5a94b41927', // 2026-07-25 for 2026-07-24 7018   att        Overcast
    '96d08be8883055c5ee042f47f0c0ec2b2e3d5a8d', // 2026-07-25 for 2026-07-24 7018   att        Overcast
    'd21f11ce4adc74d6d7f95affcf3d76dfbc5bb4c0', // 2026-07-26 for 2026-07-25 20001  charter    Firefox
    'fa3b6cc8ade5d13c1579ab6ac0385007d3f974e7', // 2026-07-26 for 2026-07-25 3209   vodafone   Overcast
    '03a3457c3fe7337161a7076735ca5490b348bd1e', // 2026-07-27 for 2026-07-26 32934  facebook   Chrome, Edge, Firefox
    '066bf5c08688027c30fb6673d5f5e214f598e6a8', // 2026-07-27 for 2026-07-26 32934  facebook   Chrome, Edge, Firefox, Facebook Bot
    'db0d1faa7bf1cfefa603818800216b47e3739453', // 2026-07-27 for 2026-07-26 136787 packethub  Overcast
    '8c2d0db854fd64e662bf7b1bc487d6d4e765c12d', // 2026-07-27 for 2026-07-26 24560  bharti     Chrome
    '7058fc7dc5f63d3642f9bedb34722f3426ab7e94', // 2026-07-27 for 2026-07-26 7018   att        Overcast
    '0c7113774c36f2b53805b4b714a122a0429e5cb3', // 2026-07-27 for 2026-07-26 7018   att        Overcast
    '5d20b7b3e19e3d44bacb6aca2ded8c392582ad4f', // 2026-07-27 for 2026-07-26 13335  cloudflare Firefox
    '5d20b7b3e19e3d44bacb6aca2ded8c392582ad4f', // 2026-07-27 for 2026-07-26 13335  cloudflare Firefox
    '4a3c2b1585380e61f33cd5e94bdfc653597c675e', // 2026-07-28 for 2026-07-27 16509  amazon     Mozilla/5.0 (podcast-harvest; research)
    '74340433672c213e2946a24a9e9f89aa392fe38d', // 2026-07-28 for 2026-07-27 7018   att        Overcast
    '7933ffae3dbfcedb11005b81ed0fbc8b3538b3c2', // 2026-07-28 for 2026-07-27 136787 packethub  Overcast
    '96bd73b953b5bcf646d686a7e851cc80ac179060', // 2026-07-28 for 2026-07-27 201838 community  Chrome
    'd81eb6aa995414db76ef3ce25c81ca22585780f7', // 2026-07-28 for 2026-07-27 701    verizon    Firefox
    'd5effdcb80f34221daeceb7627f4f820e4c8d161', // 2026-07-29 for 2026-07-27 7018   att        Overcast
    'fb496af00b4b6cf1d25976435e44603f7276b256', // 2026-07-30 for 2026-07-28 393249 ubc        Chrome
    '483a2b4ab85bf67e99b8eadd5d46fa83fd389b4a', // 2026-07-30 for 2026-07-29 20001  charter    Overcast
    '531510be0d52deb93b153eb38bc9171c88ea4941', // 2026-07-30 for 2026-07-29 7018   att        Overcast
    'f5a6afa47046065ba1e9d6df50857ee8d10ecc9d', // 2026-07-30 for 2026-07-29 31898  oracle     Mozilla/5.0 (compatible; DuplexChatFetch/1.0)
    'fb3fb81ce08359fe5704d0a8ca74b0997988dd2c', // 2026-07-30 for 2026-07-29 7018   att        Overcast
    '23363684382d403d5bfb0902fd2a144c5beb6973', // 2026-07-31 for 2026-07-30 202662 hytron     Chrome
    '2b7b6a332e9292d718dfe513241528e1e75ad899', // 2026-07-31 for 2026-07-30 202662 hytron     Chrome
    'd4e36eeac97abdbb0c237863f1064ecefe16519b', // 2026-07-31 for 2026-07-30 202662 hytron     Chrome
    '7ac0807642f9a23ea9e30c225795618e8ea771ec', // 2026-07-31 for 2026-07-30 8412   tmo        Chrome
    '10f56de7ed109dc1a1cfc48ea60b3217b5422815', // 2026-08-01 for 2026-07-31 5650   frontier   Overcast, AppleCoreMedia, Safari
    '2de287d47f7c56bdb97f051384924f44ecd203e5', // 2026-08-01 for 2026-07-31 20115  charter    Overcast
    '4dccd36afcf700d4382229068cc749ea52d51392', // 2026-08-01 for 2026-07-31 7018   att        Overcast
    '045027148c8e5712dc41217cae8e91b10f284cbb', // 2026-08-02 for 2026-08-01 5650   frontier   Overcast
    'e0a2d5331168072b8795de2fc41a1ce683f3301c', // 2026-08-02 for 2026-08-01 3352   telefonica Overcast
    'fa2cb49138d4beee74aed2823c5aa09906999221', // 2026-08-02 for 2026-08-01 19151  bbone      Overcast
    '6c334f7f9d7f8ec35471196b29bdb4462e256b87', // 2026-08-03 for 2026-08-02 6830   liberty    rss-to-whisper/2.0.0 https://github.com/baz8080/rss_to_whisper
    '89707bd9783ea9107446d631c3eea1eace77b039', // 2026-08-03 for 2026-08-02 13335  cloudflare Chrome
    'eecc1d866491fa30e86454c4034ddc8b4f10a1bb', // 2026-08-03 for 2026-08-02 8151   uninet     podcast-archive-backfill/1.0 (personal archive)
    '86f7e29364cc296b04b2d2fc59c1db904de2f5c9', // 2026-08-04 for 2026-08-03 48602  connect    Chrome
    'a00e2e128a9cdb568bfee4f995d84afa5f6f85b4', // 2026-08-04 for 2026-08-03 20001  charter    Overcast
    'a76b00eeb412d42747330370d8f3d0602727aa8d', // 2026-08-04 for 2026-08-03 25369  hydra      Overcast
    'c513de749c91a4c0a4eec522158e68b7b59d5ed9', // 2026-08-04 for 2026-08-03 3352   telefonica Overcast
    '198d5d4c0b9ee71dcd1dcce68ccc48885eb335ca', // 2026-08-05 for 2026-08-04 202662 hytron     Chrome
    '2eab921149e8b451745c465a2f39f40425984295', // 2026-08-05 for 2026-08-04 136510 streamline Chrome
    '4e1e6365037ffcb9e22a9edf6e3d5f73cc8a5ce8', // 2026-08-05 for 2026-08-04 20001  charter    Overcast
    '9083d1b74418ff0b22dc2274af802b27c9537004', // 2026-08-05 for 2026-08-04 202662 hytron     Chrome
    'cb9e289aa9d829fa57d29eea114d44bdc66bf1d0', // 2026-08-05 for 2026-08-04 7018   att        Overcast
    '07aa0041496243c0608bae93cbd7865de257042b', // 2026-08-06 for 2026-08-05 197540 netcup     kweb-wikify/0.1 (podcast player)
    '15649645c278b49e140555946390820a7e54b1e7', // 2026-08-06 for 2026-08-05 20001  charter    Overcast
    '17ddf9e7670c71124a0a884a8b7d35a34b54a90e', // 2026-08-06 for 2026-08-05 48090  techoff    Firefox
    'c5477f607c65bd4c9be2f31927f744a76bfd74e1', // 2026-08-06 for 2026-08-05 9304   hgcglobal  Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '57d6fd2457fd909f33126493cf2452e7ae2b046b', // 2026-08-07 for 2026-08-06 212238 datacamp   Chrome
    '5941859867b4792ff8b00e843c44a6f0e375e56d', // 2026-08-07 for 2026-08-06 7018   att        Overcast
    'f22d1462994c3ebb9dd11c4d5a00c7890db33b6e', // 2026-08-07 for 2026-08-06 7018   att        Overcast
    '62c472ef5bfb215cea486cfb8f79a6d0f135db7c', // 2026-08-07 for 2026-08-06 6677   mila       PaidcastAudioFetcher/1.0 (+podcast benchmark)
    'd8287d1e15210c665608fd8ba121f50506f5ba29', // 2026-08-07 for 2026-08-06 701    verizon    Overcast
    '809fe0df68eaa6b5763e594736f8d6b17453b1a1', // 2026-08-09 for 2026-08-07 7018   att        Overcast
    'a1880b8a99a2aa17e0257de2fb275dfbe56b2d0d', // 2026-08-09 for 2026-08-08 701    verizon    Overcast
    'aaac5ff575f787f9a7cf57092597470b1c8c9dde', // 2026-08-09 for 2026-08-08 399282 connext    Overcast
    'cd352f4836ccb9c61a4715894ea90dff04ccfcb6', // 2026-08-09 for 2026-08-08 4808   unicom     Chrome
    '1dc4a2141523cbcced4639279adb091d16803f78', // 2026-08-10 for 2026-08-09 5378   vodafone   CastBox
    '1efc674e09003590dd46f422bcb9c221ebd4b17e', // 2026-08-10 for 2026-08-09 7018   att        Overcast
    '605de65e2c00d1fa2b0a60c870b4f1778cd4685a', // 2026-08-10 for 2026-08-09 207137 packethub  Overcast
    '938d81e2d2ee7c86d28464c7c57c35bf50d1d51f', // 2026-08-10 for 2026-08-09 3352   telefonica Overcast
    '31afa9ad32fb2b3b141d49abc61f02623b008c75', // 2026-08-11 for 2026-08-10 212238 datacamp   Overcast
    '562e33a758de7b4b65234e6761ee7be193a3725a', // 2026-08-11 for 2026-08-10 3209   vodafone   Chrome
    '58c8823baefdac199ec8b912d260d8f28dfa9cc1', // 2026-08-11 for 2026-08-10 1312   vt         Chrome
    '96ff93bfdaa4c3c0c9df97a4f52a6558c46b4169', // 2026-08-11 for 2026-08-10 7018   att        Overcast
    'cbb481239218030ab2a78315c263e6a827b23443', // 2026-08-11 for 2026-08-10 7018   att        Overcast
    '50b88b8f22dda81824ae472eab3468a49c58e9f5', // 2026-08-12 for 2026-08-11 62240  clouvider  Overcast
    '7258cad3892d231d3c7c94e1179fffdeb6ab70eb', // 2026-08-12 for 2026-08-11 62240  clouvider  Overcast
    '58c994db28004f61a863730e9922df1517874128', // 2026-08-12 for 2026-08-11 20412  clarity    Overcast
    '9b8bf5b587d2f9e53dde0eb6dfed18984e48a9c5', // 2026-08-12 for 2026-08-11 20412  clarity    Overcast
    'ac1507dba5459e05de69904d36a13131f83d1459', // 2026-08-12 for 2026-08-11 7018   att        Overcast
    'e4959f1aafebf613204b2fcc6885cacc3eb02567', // 2026-08-12 for 2026-08-11 1312   vt         Chrome
    '6a3bc6463eae18d4f38409e44b065bfb4527e8be', // 2026-08-14 for 2026-08-12 396356 latitude   Safari, Chrome, Edge
    '9ca3ab00bb6b9d2d9299df87389c68994f8b4a61', // 2026-08-14 for 2026-08-12 20412  clarity    Overcast
    'f060b27943135f79dc457978881f4669a614ab40', // 2026-08-14 for 2026-08-12 7018   att        Overcast
    '4fcc9cd16b24f1dd29104a7b12bf45004d5926ad', // 2026-08-14 for 2026-08-12 7018   att        Overcast
    '68dc623fff3af4d3cde60ca9a4e8c21bc997eb08', // 2026-08-14 for 2026-08-12 7018   att        Overcast
    'd3be3983a4319946085f32666c12c550fc9815ac', // 2026-08-14 for 2026-08-12 7018   att        Overcast
    'fd0b74cf345df4bad266b764d1eb0b565393fedc', // 2026-08-14 for 2026-08-12 38136  akari      Edge
    '0dc6b04492e6cab75c6bebe3b14657bf38fe2216', // 2026-08-14 for 2026-08-13 20412  clarity    Overcast
    '4d619f01a857f5e473d45bd9c8227a4c8b862bfc', // 2026-08-14 for 2026-08-13 33363  charter    Overcast
    '689e0047cdbb9c2898daaed88433311e7e1f8fcc', // 2026-08-14 for 2026-08-13 701    verizon    Overcast
    '0e14c20efbf4e56aab1d878307e0181cb15a08d4', // 2026-08-15 for 2026-08-14 33363  charter    Overcast
    'ab4d7180833f078e8fb838233c79e2b78fef6372', // 2026-08-15 for 2026-08-14 3352   telefonica Overcast, AppleCoreMedia, Prestocast
    'b217dbf99494f58899b1dd2189bd39ea7654b957', // 2026-08-15 for 2026-08-14 9908   hongkong   Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
    '22a9d6e11987193fcff51f0da51f7fc7ac3770ff', // 2026-08-16 for 2026-08-15 63949  akamai     nuance-net-ingest/0.1
    '313637b7cf0b6796c27deb1b03b095bb320984b0', // 2026-08-16 for 2026-08-15 7922   comcast    Overcast
    '49e998f9e4e4d9ad02c02166e12c40e1fb01c9d2', // 2026-08-16 for 2026-08-15 7018   att        Overcast
    '6cf232a29eb1d631aa5d26ab11c3f234885f4ed9', // 2026-08-16 for 2026-08-15 1312   vt         Chrome
    'a43db9d80ef795e7e8e44f7d4b901fdab4f58d30', // 2026-08-16 for 2026-08-15 14061  do         BitcoinEducationArchive/1.0
    '11d9c406574de001a48b9bb12c3dc430cf8bdeae', // 2026-08-17 for 2026-08-16 7922   comcast    nuance-podcast-download/1.0
    '491ccc586127a6495481aeb72170d5ee5b2d2afe', // 2026-08-17 for 2026-08-16 701    verizon    Overcast
    '7223b3df260f65d2452d11ddf1ad7162cab80d6d', // 2026-08-17 for 2026-08-16 5650   frontier   Overcast
    '9705bda2fbb470db638302a0503e04e88aa6f9bf', // 2026-08-17 for 2026-08-16 7018   att        Overcast
    'b9fb2c329cfd2cce4e9f0e582b8f5dce2e61a86f', // 2026-08-17 for 2026-08-16 7922   comcast    Overcast
    'f5e2b197e9de4d876fdef7306153ec429133dbb1', // 2026-08-17 for 2026-08-16 401182 applied    Chrome
    '0f37e3a66f87ae9b8d42bedc0785b525fc1e5ca5', // 2026-08-18 for 2026-08-17 20412  clarity    Overcast
    '35d966bf19be7c92f3698fde256a97c789cdb57b', // 2026-08-18 for 2026-08-17 7922   comcast    Firefox
    '3763801bb3edc9f5bc4a83cfb1cdb3221b396c0c', // 2026-08-18 for 2026-08-17 138997 eons       Safari, Chrome, Chrome, Google Podcasts
    '944f76d3da51b0fc29822d941b73b5e2c2952f6b', // 2026-08-18 for 2026-08-17 976    corenet    Xiao Yu Zhou
    '2e112bec927c575f0c1652ecd3cb13b2f8e27bfc', // 2026-08-19 for 2026-08-18 7018   att        Overcast
    '30fac4bb682c19b3ba6eec239f369b1e69d013b9', // 2026-08-19 for 2026-08-18 394056 bif        Overcast
    '49bc917d2b4232556b0ae87c3058985124c41c93', // 2026-08-19 for 2026-08-18 400238 pieg       Chrome
    '7aa046379307065aea437683f74e9e369a44a1ff', // 2026-08-19 for 2026-08-18 22773  cox        Chrome
    'c12b393f726900cda347eb2a195ccf54209d8ad1', // 2026-08-19 for 2026-08-18 7018   att        Overcast
    'da5adbfb74cf11fc8d8ee3cdfc39b9ff2d320454', // 2026-08-19 for 2026-08-18 16509  amazon     rssfeedexporter/0.1 (podcast archiver; info@allCHGO.com)
    'f2de0bf3c0d4621b564e4728b36428f40a888274', // 2026-08-19 for 2026-08-18 1312   vtech      Chrome
    'c98148b3b2f65ab1d25ce336360f61ac64c16807', // 2026-08-20 for 2026-08-19 3352   telefonica Overcast
    'df18013aa7cf5fe95ccc97b38d0314f2a6125336', // 2026-08-20 for 2026-08-19 701    verizon    Overcast
    'b52431e995f51e1f5301241f8cb69d4f2941bd57', // 2026-08-20 for 2026-08-19 701    verizon    Overcast
    '2ef75374d1b527a4da77913c172ed583ed89d5e4', // 2026-08-21 for 2026-08-20 3209   vodafone   Edge
    '5241bfc37325556911d52c83ba568fc9aabee840', // 2026-08-21 for 2026-08-20 7018   att        Overcast
    'c60728eeba7554576344680eae4eb2907a79b18e', // 2026-08-21 for 2026-08-20 11232  midcont    Chrome, Apple Podcasts
    'f81c2d6770e0225023a1c6017d9afc683cb2ccc6', // 2026-08-21 for 2026-08-20 3352   telefonica Overcast
    '005f187e1ed90008df584d649ea0f04fbc3ee2e6', // 2026-08-22 for 2026-08-21 8412   tmo        Chrome
    '801d3e5967ea56057449add52cb6a85c8b737fbf', // 2026-08-22 for 2026-08-21 701    verizon    Overcast
    'e825cf97785570c27f908da2e5d28a051aff8139', // 2026-08-22 for 2026-08-21 7018   att        Overcast
    '241cc00332698f637ddadcb196d119b006bc4f7b', // 2026-08-23 for 2026-08-22 1136   kpn        Overcast
    '415b2ba39e3b2689285ed7823711b63bb1fb13f6', // 2026-08-23 for 2026-08-22 7018   att        Overcast
    '874fd61a7e7698ad188ddd41838a019ff98cebd6', // 2026-08-23 for 2026-08-22 7018   att        Overcast
    '1f7bb18982d5ca067b5764be0a097c40a9351629', // 2026-08-24 for 2026-08-23 701    verizon    Overcast
    'd5df245b7564a90af6e2ce904126d3a6d4323e1f', // 2026-08-24 for 2026-08-23 701    verizon    Overcast
    '46a524bed0436fe531fd8293f3ce959a15a8bfed', // 2026-08-24 for 2026-08-23 7018   att        Overcast
    '64b20ce93ab7dcfbe83836d7197a1790aad7f5fd', // 2026-08-24 for 2026-08-23 7018   att        Overcast
    'c6797b1721eedfbb348a21fd596f9cfa6191cc56', // 2026-08-24 for 2026-08-23 7922   comcast    Chrome
    'd7e6522f198fa3e224e654c79e84503e19f6c1d6', // 2026-08-24 for 2026-08-23 32489  amanah     Overcast
    'dfe746382125b48625971a217328af27027e6ea5', // 2026-08-24 for 2026-08-23 24560  bharti     Chrome
    '6e10355fd5f46d1a576367cb4fe7b693a041cc64', // 2026-08-25 for 2026-08-24 19318  interserver Chrome
    '7f3ea4cecf6744a171187905add45b00e4f48b2e', // 2026-08-25 for 2026-08-24 701    verizon    Overcast
    '892fd548f60eb20edc2d8301b6c3a8db25d933ed', // 2026-08-25 for 2026-08-24 701    verizon    Overcast
    '2b4da96fcb724fab6c116bd848434187f8f32212', // 2026-08-26 for 2026-08-25 7018   att        Overcast
    '8f8431d0dfd07b2ef7f80b073cacb2444c5e7e25', // 2026-08-26 for 2026-08-25 1312   vtech      Chrome
    'd3d87293779b47af48f60bfc018ef3a534798271', // 2026-08-26 for 2026-08-25 701    verizon    Overcast
    '2367021ccd3642bf491b1db9fb687e3781b28b77', // 2026-08-27 for 2026-08-26 5089   virgin     audiobookshelf, Apple Podcasts automated checks
    '5556f0724be9b1de2b5adbe8a6b4ec5c2c1b10bf', // 2026-08-27 for 2026-08-26 20412  clarity    Overcast
    'a55ae484f6a5894d08d845cea4c92389288ce41c', // 2026-08-27 for 2026-08-26 20412  clarity    Overcast
    '5a116fd21742d9a6e48675898799d4577e9580cc', // 2026-08-27 for 2026-08-26 701    verizon    Overcast
    'cb282a144e49ead5e6212d367cc79b9e78a29579', // 2026-08-27 for 2026-08-26 701    verizon    Overcast
    'b89c3a869d7ee6979bb3685eddb3043fbd796420', // 2026-08-27 for 2026-08-26 7922   comcast    Overcast
    '007ea0cae76e9c133dd581d55f18df47e94bda5c', // 2026-08-28 for 2026-08-27 3269   italia     Chrome
    '58981391dbee1637423491f2f283c1021620bb82', // 2026-08-28 for 2026-08-27 701    verizon    Overcast
    '9d93817d63fd35980a90984adfab50a4130ebcc3', // 2026-08-28 for 2026-08-27 30600  metronet   Overcast
    '0566337158ea7b79c95313361d8081874b24c362', // 2026-08-29 for 2026-08-28 12876  scaleway   Chrome
    'af843f055c652b77452734c958daa11bfd567ed0', // 2026-08-29 for 2026-08-28 701    verizon    Overcast
    'e0ec65ffb339c542bf614d644e9d9935f1cd6132', // 2026-08-29 for 2026-08-28 31898  oracle     InworldTTS-DataPipeline/1.0 (+research dataset collection; contact yufei@inworld.ai)
    'f615b6c128cac77c6b0108f7f7f98434979a5bf9', // 2026-08-29 for 2026-08-28 7922   comcast    Overcast
    '167ec662add86311dadc8893cce50a206d4910ff', // 2026-08-30 for 2026-08-29 701    verizon    Overcast
    '20289250a8bb884b3d9ca87ecf0dfc70c618a87b', // 2026-08-30 for 2026-08-29 701    verizon    Overcast
    'c99a9e8377ab981f06908a8378403430efec6f6c', // 2026-08-30 for 2026-08-29 701    verizon    Overcast
    '85c618bf57631352ac98ae9c781c8aa4b0a1d9c9', // 2026-08-31 for 2026-08-30 701    verizon    HiddenPod/1.0, HiddenPodPipeline/1.0 (audio-quality-analysis; +https://hiddenpod.com)
    'a2be3a197e35ff1b3e53c763e685e1441f1009f6', // 2026-08-31 for 2026-08-30 137263 netease    Safari, Edge, Chrome, Google Podcasts
    'a7c290b30c2abb1c5dbdf111ff5d735b39cc9219', // 2026-08-31 for 2026-08-30 701    verizon    Firefox
    'c86e87075322233d51ccd2c362799fd5c4268b4f', // 2026-08-31 for 2026-08-30 1312   vtech      Chrome
    'c9e0e5cd41329e9f03be200a45285372f557ce5e', // 2026-08-31 for 2026-08-30 7922   comcast    Overcast
    '1259ba11484bbee97b9ee82326bb2b54f5e80c3d', // 2026-09-01 for 2026-08-31 16509  amazon     iTunes
    '158ed13e349c659eaea3ea024ddd7f1e565064f1', // 2026-09-01 for 2026-08-31 55836  reliance   podcast-archiver/1.0 (personal offline listening)
    '16dd27f5bb487e15b1fac6583e38ccd9d93ac0fa', // 2026-09-01 for 2026-08-31 9009   m247       Overcast
    '2d126f3171cc50f9f65472d87359637a2389a206', // 2026-09-01 for 2026-08-31 701    verizon    Overcast
    '8a362692968d08ef3084fdf5d4734ecdfa9436ba', // 2026-09-01 for 2026-08-31 24940  hetzner    Apple Podcasts
    '1138d2c9d4e919d9159f9dd3ff015b9599156a0d', // 2026-09-02 for 2026-09-01 8412   tmobile    Chrome
    '662f28011635c38c69337a034b116597fe863768', // 2026-09-02 for 2026-09-01 3352   telefonica Overcast
    'a7237b53a11a7a731d1776f0724686acd185854f', // 2026-09-02 for 2026-09-01 701    verizon    Firefox
    'daaf54f7b767c5c73699bab495d0f5d4e5b7f731', // 2026-09-02 for 2026-09-01 1312   vtech      Chrome
    'ecf6605f5fa1640b76b3b87911774f02d6149886', // 2026-09-02 for 2026-09-01 19151  bbone      Overcast
    'c7a45249bca1fa1b4836723cd5c88665dfb60b3e', // 2026-09-03 for 2026-09-02 400238 pieg       Chrome
    '618564d36294a7c8c05e4b8b66903d173c9a7e47', // 2026-09-04 for 2026-09-03 30600  metronet   Overcast
    'c7f6e6bc5828738379325ff5b16dc540d3417dd6', // 2026-09-04 for 2026-09-03 3320   telekom    Chrome
    'd757dd14d22d6a0d457f507ae5c432924b56c378', // 2026-09-04 for 2026-09-03 701    verizon    Overcast
    'fab2cf82f7c4302deb4de219f5ad89f07b0aebaa', // 2026-09-04 for 2026-09-03 701    verizon    Overcast
    '0823330cca382a19e96dc9972874ef1983e70ad9', // 2026-09-05 for 2026-09-04 21928  tmobile    Overcast
    '28464b315d97ae3d3814f248f3b796b4bcf72775', // 2026-09-05 for 2026-09-04 398721 oxio       Apple Podcasts automated checks, audiobookshelf
    '542ad338decc2affcadbc83d992f6303149e048c', // 2026-09-05 for 2026-09-04 701    verizon    Overcast
    'dd9c7cb399119f49ea2d54f13c341a2f5ec5b8fb', // 2026-09-05 for 2026-09-04 9299   philippine Chrome
    '201798da2771f7f8f08bdb6b96cbc61b9e153383', // 2026-09-06 for 2026-09-05 7922   comcast    Chrome, Safari
    '2b53e274bd8cbd1eb66c3b5ea0aae8668201b97a', // 2026-09-06 for 2026-09-05 701    verizon    Overcast
    'e376febf374d708c8a865ad47abc2804b8e9a37f', // 2026-09-06 for 2026-09-05 701    verizon    Overcast
    '5b12ac371483c5fca55e06cc5e875906fbd95e3e', // 2026-09-07 for 2026-09-06 8821   wwz        K Capital AVATAR archive (podcast keep-fresh; admin@k-capital.ch)
    'd665d99d5aac2a6d6eb28d3b67fccaf225902749', // 2026-09-07 for 2026-09-06 23316  belair     NeoLabPodcastArchive/1.0 (+https://neolab.ai/acquisition)
    '22f46c6a4150bf56acf5b386e9761b978f605063', // 2026-09-08 for 2026-09-07 6167   verizon    Podcast Addict, stagefright
    '32be56ee5ae45c15902a2aac83c5556e28aca282', // 2026-09-08 for 2026-09-07 6830   liberty    Overcast
    '38e1fd807d817808cb272090bf35401e385bad27', // 2026-09-08 for 2026-09-07 16509  amazon     DiarizationPodcastDownloader/1.0 (public episode download), Wispr-Diarization-Research/0.1
    '2c1574da0a7d02af2202e5d9b10b6ad483efe37c', // 2026-09-09 for 2026-09-08 18403  fpt        Chrome
    'cc2572f16669797d6ec66ceefafa8ae81ff28636', // 2026-09-09 for 2026-09-08 37963  alibaba    Safari, Chrome, Google Podcasts, Edge, Firefox, Facebook
    'cdaa339dc67d11b9c478069fb72a41fc69799970', // 2026-09-09 for 2026-09-08 202870 dimensione Chrome
    'c31d72a2f1beabaca1ed7528d8693dad796b68bb', // 2026-09-10 for 2026-09-09 11562  netuno     Chrome, Safari
    'dba3614e9de6000b129ef414206d878f0f216890', // 2026-09-10 for 2026-09-09 6830   liberty    Overcast
    '1d1d92728e996f72c4dfa3f447bbd44262da56a4', // 2026-09-11 for 2026-09-10 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '433a21a5a1b187b4f33896229e6655f0b189627c', // 2026-09-11 for 2026-09-10 56478  hyperoptic Chrome
    '59a6728e423f9de53ce27d02ff0a0497bde2b4f0', // 2026-09-11 for 2026-09-10 16509  amazon     AppleCoreMedia
    '5e33eef44b6de5b37ccfb069a81c6b31cedccaa7', // 2026-09-11 for 2026-09-10 16509  amazon     AppleCoreMedia
    '6914b0c4285f61febf604427114bb438a0e7c760', // 2026-09-11 for 2026-09-10 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '7d9073b33821c22a2f6fe7d726a8e3fcf557c13e', // 2026-09-11 for 2026-09-10 16509  amazon     AppleCoreMedia, Apple Podcasts
    'f417ea70c413aeb1be0fbb85c1cb7acd5274f855', // 2026-09-11 for 2026-09-10 16509  amazon     AppleCoreMedia, Apple Podcasts
    'fef3f977a2c16d95b5dbcb6e3664b002afe1f3ba', // 2026-09-11 for 2026-09-10 2764   aapt       Apple Podcasts, AppleCoreMedia
    '0f0882faeeb91efab4ae5dd20cb7b50ffc6ae3f6', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '121333e02adf9afa174de4c85ac72363bb23b08c', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '17bfc79e0645958b00527d7e12a9350bbaca3323', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '23c37d69fb1bfd18b630c8074aaaa685994dde49', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '26b1fdc2b74f1b16b4498532c19636ebfaa3b073', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '2cba4d05667df3aa9f0a8560f7a3f12de59486c8', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '2d75036ffb34fd8c35a1b2a2d2a59dd2e5bd7a39', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '372808a041054385ad5218d0826e19bf49fbf37b', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '3d037a7a1564b2789ae2f86be5306b1b78c7e1f7', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '3dbdbd9465eaeb723fa760170e62f7d32d27b3b5', // 2026-09-12 for 2026-09-11 33915  vodafone   Apple Podcasts, AppleCoreMedia
    '3f86c0da6cec64b218475819638eef1c25ad687f', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '43b0f6a4c339d67a2091486057e95c5a5a019a90', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '55231cbc3af3eab2e62f66ce9f436e877a27c855', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '578f96e3b43f3ff5174359f9b8fe9964cf40a9e2', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '60da2185c2667684392622cdad59d58dd7c1da7b', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '73a228883edc07cfcf441207092780275edf6dba', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '7709388ce1c32202b99dc7f77349966137f564da', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '7e07675faaae7d146a2f83e83b171c917d3395fc', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '88fdd88921df08705e30d8b4b61e51fdad18b7d3', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '9087513ed19c8ff9786a1e63fc1e005995d8e440', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '93f517c553896f771d95f42cbe1e780033412c80', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '9f9d0ea753459e208168c9fefa71f666c56f5e59', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'a4cebe5065eb7f5b415b3d1ff214816fbc3e914f', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'bfa75f9302c021269f6c135e56975f24bd180330', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'c033b91f85fd3bd07535432aaf80cd1acd78ef9f', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'c29c765ec2aa40aa071579e47a35459ca44c4c70', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'c3d1794300dcf09ea0d3b0da5baf514981296ed0', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts
    'cfaa5f8cbb0a75d014f6e6a11ea6c812aba20427', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'd72f51602dab4e44a8e1c2bfccea7ce484396e02', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'd8098e5d6e8df5fed01a06f69780cc6b8915ecba', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'dcbd6ce29be8869caea83bc4c4d53f9c5c0dcef6', // 2026-09-12 for 2026-09-11 31898  oracle     Chrome
    'df8b7d0b5c90b42f3d11880dc321697f94949e11', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'e902d3f627c94630921e15bc9e98c0667a305429', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'ea282bb34a9a20ad9bb713d84682e60a567be182', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'f3e95b1694f8026b221bead0c34c4480452b6f54', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'f5a086fc2188ced7784b0bda15fc42eb12f82884', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'f81dc60c101d89dd7eedec9d94da48656e036fac', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'f93c4814c4a15509ca0030b3872e33f24849791a', // 2026-09-12 for 2026-09-11 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '19c80b62e0dbdace489847a085e8bc7af399559c', // 2026-09-13 for 2026-09-12 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '4c68fbbe7993657c0ee28e7a8b126ffd160c656e', // 2026-09-13 for 2026-09-12 55836  reliance   Mozilla/5.0 (podcast-archiver; personal offline use)
    '733e1a3c1664a2e5e0feccf58857d6f6871fc3cc', // 2026-09-13 for 2026-09-12 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    'c25c7c158f9768c4163dd2d0ec29a412988e4b05', // 2026-09-13 for 2026-09-12 16509  amazon     AppleCoreMedia, Apple Podcasts, Chrome
    '1e23710d4863f81ea13f5cc2017be36a1d400ae9', // 2026-09-15 for 2026-09-14 3320   telekom    Chrome
    '0cae183da6780bdc97b44695f20ad7259ce2afd8', // 2026-09-16 for 2026-09-15 7922   comcast    Mozilla/5.0 (compatible; dispatch/1.0), curl
    '20a30ec8a757eac86dd9ec4eaa902634ecaddadb', // 2026-09-17 for 2026-09-16 20001  charter    Chrome
    'e888a1593e3ccf8f367c627d2b974df8731db260', // 2026-09-18 for 2026-09-17 3320   telekom    Chrome
    '27861a40252441cf85dc23f068a51ab7f13c85fd', // 2026-09-19 for 2026-09-18 22773  cox        Overcast
    'b61407c9c804756d75aa6af39105db20a2f5ee64', // 2026-09-19 for 2026-09-18 3320   telekom    Chrome
    'eaf0abe66be8bde7cd8a9b2e3a7f1184fcc885b4', // 2026-09-19 for 2026-09-18 20473  constant   Chrome
    '0b82b6bbb2bb59ea5866c4ce733b1e3f724b4913', // 2026-09-20 for 2026-09-19 22773  cox        Overcast
    '23c3f07e37107e3259f53dd0120dd0a531141739', // 2026-09-20 for 2026-09-19 212238 datacamp   Overcast
    '4d8d35fb0491c5742aa92ef12dbc0df3235746d5', // 2026-09-20 for 2026-09-19 3320   telekom    Chrome
    '59d582e971bae5c0054adc205dfebb5ee7665d15', // 2026-09-20 for 2026-09-19 22773  cox        Overcast
    '5e91fe74f00854c77237f6dd733e167a8509333b', // 2026-09-20 for 2026-09-19 6830   liberty    Overcast
    '2fa4a398245276c68f3b94b22a847b825d6aeada', // 2026-09-21 for 2026-09-20 577    bellcan    Chrome
    '85d305e6fb8dc6e937a54216a653541b5e91e0b8', // 2026-09-21 for 2026-09-20 12876  scaleway   kyutai-research-sampler/1.0 (dataset audit; contact: atsumoto.ohashi@kyutai.org)
    'bbef250c4d7dcce5186b3f28326ad036e35aafb7', // 2026-09-21 for 2026-09-20 3320   telekom    Chrome
    'fbb6c9dfac67dc6691f7f5b662b9465fdb03ae7e', // 2026-09-21 for 2026-09-20 6167   verizon    Overcast
    '3b6229f7f8c16b33dbca2ff90cfd7fcae6c5a1ef', // 2026-09-22 for 2026-09-21 3320   telekom    Chrome
    '4aaeffc3b8ca679c641afec703ec8c20c0d64ea8', // 2026-09-22 for 2026-09-21 3320   telekom    Chrome
    'a45870216d18d304210d6011c3f4d3ff36a1f7f5', // 2026-09-22 for 2026-09-21 22773  cox        Overcast
    'b299b9018f70f2919b3327f1faca0706d2227029', // 2026-09-22 for 2026-09-21 3320   telekom    Chrome
    'ce40a982513950188e5d06489748791c7712aa1d', // 2026-09-22 for 2026-09-21 6830   liberty    Overcast
    'f173eeed2affd1123b541be0617e1acf2af7b5f7', // 2026-09-22 for 2026-09-21 6167   verizon    Overcast
    '07dfe3b4372e8dae8bc8face30846f893e9f8180', // 2026-09-23 for 2026-09-22 22773  cox        Overcast
    '65d3c7c2dc3cef37e05c2e90b6b995d94361494b', // 2026-09-23 for 2026-09-22 3320   telekom    Chrome
    '93c8949d5a86537443b3bd67ae60c70015ab882c', // 2026-09-23 for 2026-09-22 6167   verizon    Overcast
    'a08dbba01d2b7a5392acb7b5b10df99ee9076c77', // 2026-09-23 for 2026-09-22 22611  inmotion   AzuraCast-Integration-WP
    'bbb2d7143ca319fef5a8728ce53b36afcacf483c', // 2026-09-23 for 2026-09-22 22773  cox        Overcast
    'bfbca28c105b71cc28ad69b66d073a513744a34f', // 2026-09-23 for 2026-09-22 3320   telekom    Chrome
    'e0ac8102f3bf68afc825c3948c47f9fa01fe896d', // 2026-09-23 for 2026-09-22 22773  cox        Overcast
    'ef8bae8cdf7ec6f33d0f626689424c5af15e2a06', // 2026-09-23 for 2026-09-22 3320   telekom    Chrome
    '497aeab8e59f06d999ceeed117d9ad250fb1a17d', // 2026-09-24 for 2026-09-23 133310 netzone    Mozilla/5.0 (Windows NT 10.0; Win64; x64)
    '5b933099c5d2a1873d2900f2f4be32a87f50610c', // 2026-09-24 for 2026-09-23 6830   liberty    Overcast
    '68acd9c8e7696717f7cccfe9e1dcea3d47859556', // 2026-09-24 for 2026-09-23 3320   telekom    Chrome
    '9325823a788e179e15c6e39a907d0666a0e2447c', // 2026-09-24 for 2026-09-23 14061  do         PodcastAI-FeedValidator/1.0 (+https://podcastai.com/feed-validator)
    'e99927c1f1b40cf58eba0d7a45b4f09cb08749f0', // 2026-09-24 for 2026-09-23 14061  do         PodcastAI-FeedValidator/1.0 (+https://podcastai.com/feed-validator)
    '75b50f58cf922e98ee2c33e4445db9701dcf6222', // 2026-09-25 for 2026-09-24 3352   telefonica Overcast
    'bc85277e856d7ec5a9a7313ba3da8b451f2cbc1e', // 2026-09-25 for 2026-09-24 14593  spacex     Overcast
    'bd1b4d8d90d1df6547e1941e21a7959309fcaf74', // 2026-09-25 for 2026-09-24 6167   verizon    Overcast
    'c6a50af46af1df6ac8710195e5bf69e5deaf57df', // 2026-09-25 for 2026-09-24 3320   telekom    Chrome
    'df736b9c3b521af5845b378452af3c628884a42f', // 2026-09-25 for 2026-09-24 15704  xtra       Overcast
    'e40feb17b46474e9113653b8e880aa7c913f5e41', // 2026-09-25 for 2026-09-24 15704  xtra       Overcast
    '00a13aa155458b07a3886b9d490859a256a2c3da', // 2026-09-26 for 2026-09-25 7922   comcast    Overcast
    '37f1b1700f9606b63b5342f5d39bfb3863281877', // 2026-09-26 for 2026-09-25 3352   telefonica Overcast
    '43b12d3d707c14e082fcebff5fda4545b4fc0972', // 2026-09-26 for 2026-09-25 209    centurylink playerweek/0.1 (personal research archive)
    '4a25407087d7373affd52925176f57ba886ffe00', // 2026-09-26 for 2026-09-25 6167   verizon    Overcast
    '510ccb53cc6b339b0b2eea50d8ee2442f5727a34', // 2026-09-26 for 2026-09-25 3352   telefonica Overcast
    'b03d05c56ddf0f3ea800ab102c33b9691601a0d6', // 2026-09-26 for 2026-09-25 154049 exatech    Chrome, Safari, Google Podcasts, Edge, Firefox, Opera
    'b7f7f20831be09ff4109e4d6d5f496ae35a56fd6', // 2026-09-26 for 2026-09-25 154049 exatech    Chrome, Safari, Edge, Google Podcasts, Firefox, Opera
    'e927d7eeb205faae5ebc5cce094733c0060008c4', // 2026-09-26 for 2026-09-25 154049 exatech    Chrome, Safari, Firefox, Edge, Google Podcasts, Opera
    '28b8bb36b8d6f9ae90adf0fd83e1231aed8071b8', // 2026-09-27 for 2026-09-26 32133  tingfiber  Overcast
    'c4f372f460f18bca3116c76f41f2ad307615a44f', // 2026-09-27 for 2026-09-26 4837   chinauni   Chrome, Safari, Edge, Firefox, Google Podcasts, Opera, Twitter
    'e8f9033a5c01bc7b74c38c4bba88a5bbf489452c', // 2026-09-27 for 2026-09-26 701    verizon    Overcast Transcription Service (+http://overcast.fm/; iOS podcast app)
    'effdc73cf3e3855e39330766fbf562e2392564e9', // 2026-09-27 for 2026-09-26 6830   liberty    Overcast
    'ffd5c9e8c89646fa6b6b0663c818ebd59e9cc402', // 2026-09-27 for 2026-09-26 20001  charter    Apple Podcasts, AppleCoreMedia
    'dde363c480a2a99f5fea79e84b6fa1fdf9d4e616', // 2026-09-28 for 2026-09-27 48803  mediateknik Overcast
    '13f3dd62718d71002dc7d3fcca8d46adfcc99669', // 2026-09-29 for 2026-09-28 11320  lightedge  Chrome
    '1f141bf62ece33e9838d59b54c6cd225a336d7d9', // 2026-09-29 for 2026-09-28 4922   shenandoah Overcast
    '62b65303e01f116048b02aa5a499b70792f2a793', // 2026-09-29 for 2026-09-28 48602  connect    Chrome
    'bf9e501008e47ead7d147ab4fb1fa6214d63a7a0', // 2026-09-29 for 2026-09-28 33915  vodafone   Overcast
    'e7722a38ed92287cb954b093756f000dd271da3d', // 2026-09-29 for 2026-09-28 1221   telstra    Overcast
    '003faab389ec8c42c80b46c6b0e5a8d0188f285e', // 2026-09-30 for 2026-09-29 12876  scaleway   ffmpeg, Radioline Stream Monitoring, MPlayer, Windows Media Player, 
    '30a745cd2867e9f75b2e5fe64849d524a16d3e15', // 2026-09-30 for 2026-09-29 34984  superonline LocalPodcastArchive/2.0 (personal offline player), Firefox
    '6f470e66651cd05e7ff20a198add4bf1ff90e938', // 2026-10-01 for 2026-09-30 1221   telstra    Overcast
    '70004b6945bd31c8413fbbc71bfe15cf94b1441c', // 2026-10-01 for 2026-09-30 3352   telefonica PrestoCast, AppleCoreMedia
    '0e35ac0c49ea63e60f5bf9392cb39c174a41a312', // 2026-10-02 for 2026-10-01 20001  charter    Chrome
    '17a526e367e8bdd48e058a493010405dc1e34b8c', // 2026-10-02 for 2026-10-01 4922   shenandoah Overcast
    '32fb8c43d07341b3498949f1ca56b94d844bb29e', // 2026-10-02 for 2026-10-01 21826  corporación Apple Podcasts, Chrome
    '370662bad540e8b58bcc707008644cb5331d3ce8', // 2026-10-02 for 2026-10-01 1221   telstra    Overcast
    '612f63fe1e8987e18f426e2dd20cc0225585f15e', // 2026-10-02 for 2026-10-01 8412   tmobile    Chrome
    '80e4d2c13a7fc6085178e9903f6a8ccbfed93b94', // 2026-10-02 for 2026-10-01 3352   telefonica Overcast
    'cc09a121dc21fc6e5fd4ccad8aa34250f2792673', // 2026-10-02 for 2026-10-01 12876  scaleway   ffmpeg, Radioline Stream Monitoring, MPlayer, Windows Media Player, 
    'fa2f50440bd708a79d738297e84015e1118d2414', // 2026-10-02 for 2026-10-01 48602  connect    Chrome
    '925e712bdc36036e61c40226b2e0b9523d69f127', // 2026-10-03 for 2026-10-02 3352   telefonica Overcast
    '0b8cf8511530f4ae4d6d94ca24987d558ded32ce', // 2026-10-04 for 2026-10-03 214159 cherry     Firefox
    '1c3e0bc3cc2ad6ca7b4f34ffa259c2296038f402', // 2026-10-04 for 2026-10-03 33915  vodafone   Overcast
    'ad4e5af4299bc8e9c2f5fe15024734bacc0072af', // 2026-10-04 for 2026-10-03 48803  mediateknik Overcast
    '348bf86c72ca48233a90b8e062828fcb80a1b42f', // 2026-10-05 for 2026-10-04 213220 delta      Firefox
    '80983358f74702f4820e14ae67b45a076fdbde50', // 2026-10-05 for 2026-10-04 6830   liberty    Overcast
    'c39e62edd17a6363e2186ae66283dd17956f2e75', // 2026-10-05 for 2026-10-04 55286  b2net      Firefox
    'c4530c92944f6e56db9d23cca6f8e8298c7cfce4', // 2026-10-05 for 2026-10-04 33915  vodafone   Overcast
    'ce2a4487b76977823a4bcc0889143b85c237fa84', // 2026-10-05 for 2026-10-04 214159 cherry     Firefox
    'd9e88500c027d232025fe6433ec113e89f63a588', // 2026-10-05 for 2026-10-04 213790 limited    Safari
    'e69ed0dbfce06f761548ffc950d502b286b4afc9', // 2026-10-05 for 2026-10-04 213220 delta      Firefox
    '05ead026dea7e2e5bfda21ed44cd91211910ad85', // 2026-10-06 for 2026-10-05 3352   telefonica Overcast
    '3fb7c1a93c7e12369e541163431e7502aebd4078', // 2026-10-07 for 2026-10-06 16591  gfiber     Chrome
    'be322060d4f654f4d7a9b4c76907266523e0fe82', // 2026-10-07 for 2026-10-06 24940  hetzner    odtune/cd932c5 (+https://odtune.com/about; podcasts@odtune.com)
    'd5a0c1fa95386e0099cd5722f79b4a7be974c408', // 2026-10-07 for 2026-10-06 24444  chinamobile Chrome
    '3cef93584fccb568faa1fd33bea5d5f049d3e6e6', // 2026-10-08 for 2026-10-07 19108  optimum    Overcast
    '766a9c24c3ca9c8f479793e4c2de18c21024a644', // 2026-10-08 for 2026-10-07 701    verizon    Overcast
    '9c8a659dc246eb3dbaa0549bdf07a538d06161b8', // 2026-10-08 for 2026-10-07 26932  bravo      Chrome
    '23431ccab0f8ec958076255155f24d74b76cd99b', // 2026-10-09 for 2026-10-08 59437  northern   Miso-S2S-RSS-Collector/2.0
    '2c3b42bbaf5d7ed2167779d86ec17ed0549fa186', // 2026-10-09 for 2026-10-08 59437  northern   Miso-S2S-RSS-Collector/2.0
    '3fab6c65e5be7088585cf1df080f16a51cd4d733', // 2026-10-09 for 2026-10-08 40617  hewlett    Miso-S2S-RSS-Collector/2.0
    '3fae594071ae4f34116cdbc59fb584070e854eb3', // 2026-10-09 for 2026-10-08 40617  hewlett    Miso-S2S-RSS-Collector/2.0
    '93440da03d24a29a91963fa20758a17392f7ec96', // 2026-10-09 for 2026-10-08 59437  northern   Miso-S2S-RSS-Collector/2.0
    'a407ef1800f4177d955946750a5467dc55af0dab', // 2026-10-09 for 2026-10-08 11427  charter    Overcast
    'a93c186563c295f1086b3b73b53dc1717e61c981', // 2026-10-09 for 2026-10-08 59437  northern   Miso-S2S-RSS-Collector/2.0
    'e17600c5a97249d1521f231ac55eac297db3f155', // 2026-10-09 for 2026-10-08 40617  hewlett    Miso-S2S-RSS-Collector/2.0
    'efd9e17726cd8eb8eb400a6d048ff3349a02cc50', // 2026-10-09 for 2026-10-08 40617  hewlett    Miso-S2S-RSS-Collector/2.0
    '18cb8e0e82904036982a851ccf8fd30046049fab', // 2026-10-10 for 2026-10-09 16509  amazon     Chrome
    '3d9efcfbd39f3eee51df48d1d9b678299afad1d9', // 2026-10-10 for 2026-10-09 16509  amazon     Chrome
    '4740e97dd156de8884a1a84ceaa34bb49656c430', // 2026-10-11 for 2026-10-10 15435  deltafiber Overcast
    '945d550240b4403508b7ff62506300d9dc228dd8', // 2026-10-11 for 2026-10-10 9009   m247       Podcast Republic, CastBox, doubleTwist CloudPlayer, Anytime Podcast Player, Dalvik, AntennaPod, Apple Podcasts
    '9571bd7f0dc6321073db763541fbac5f9ed872bc', // 2026-10-12 for 2026-10-11 212238 datacamp   doubleTwist CloudPlayer, Podcast Republic, Podcast Guru, CastBox, Anytime Podcast Player, Pocket Casts, AntennaPod, Dalvik
    '97ac230829feb9de92ccaaee7e1beec7a077e99a', // 2026-10-12 for 2026-10-11 6327   shaw       Chrome, AppleCoreMedia
    'a2ceb5a219db6a28f4215ea62a6b7cf43bba23da', // 2026-10-12 for 2026-10-11 11427  charter    Overcast
    'a5a3b7e2ed8578f78369ad0bf8b7b4f0afcfd304', // 2026-10-12 for 2026-10-11 1257   tele2      Overcast
    'ab4e6a8bbcf04b161fa94f49e4ad0622ca29ce91', // 2026-10-12 for 2026-10-11 33915  vodafone   Apple Podcasts, AppleCoreMedia
    'adc64eb7c17ef77748a346566e63c8f6788aab7e', // 2026-10-12 for 2026-10-11 11427  charter    Overcast
    'ba038a42e19360e92cac5bfb560d10325461f2d8', // 2026-10-12 for 2026-10-11 1257   tele2      Overcast
    'd7c0a49961cd63a9585f3c3d1aa3e08eaab29db3', // 2026-10-12 for 2026-10-11 60068  datacamp   Podcast Republic, CastBox, AntennaPod, Player FM, Dalvik, Anytime Podcast Player, AndroidDownloadManager, Pocket Casts, Podcast Guru, Chrome, ProCast
    'fab06204015a7d3717e630e7bc12c4e1b1caa5de', // 2026-10-12 for 2026-10-11 138997 eons       Chrome, Safari, Edge, Firefox, Google Podcasts, Opera
    '6ac3d786178ab253566f04f96651cb6691356414', // 2026-10-13 for 2026-10-12 24940  hetzner    Podscud/1.0 (Enclosure Liveness; +https://podscud.com), Podscud/1.0 (Feed Fetcher; +https://podscud.com)
    'f445be90212432b8bf09aab014717e93fbe406e6', // 2026-10-13 for 2026-10-12 701    verizon    PodcastToText/1.0
    '0e0ef4768940e9cfe2c085fccbc6abe75a895db0', // 2026-10-14 for 2026-10-13 3303   swisscom   Overcast
    '27c4fa04524eca4fe923b6a688c59757547d2e1b', // 2026-10-14 for 2026-10-13 12271  charter    Chrome
    '64842db95520bdee94ebb71bffd593ffd9483ca0', // 2026-10-14 for 2026-10-13 400238 pieg       Chrome
    '6cf53e33ffb12d11e1b962b9dad6f425445af02b', // 2026-10-14 for 2026-10-13 20001  charter    Overcast
    '8f2e87547345694af5931ab02d8edaa929f11bc1', // 2026-10-14 for 2026-10-13 3303   swisscom   Overcast
    'f108959a8d921c7bdeae79992f0c03f374d69582', // 2026-10-14 for 2026-10-13 3303   swisscom   Overcast
    '049c81c4488b3fd1d7732810d0836914ab792252', // 2026-10-15 for 2026-10-14 7922   comcast    PinePods/1.0, gPodder
    '53bf869505efdf1f6156126188294d46f0e1b2f8', // 2026-10-15 for 2026-10-14 3303   swisscom   Overcast
    '766a17a030325dc7436727120c00730b1faff94d', // 2026-10-15 for 2026-10-14 4812   chinatelecom Chrome, Safari, EnglishPodcastRSSCrawler/1.0 (+RSS metadata collection), Edge, Google Podcasts, Firefox, Opera, Twitter
    '18e82a89c5e8aa22b75e10fbad5a63ed91853ed5', // 2026-10-16 for 2026-10-15 3303   swisscom   Overcast
    '68d4c7b305343ea5a3da97739ffbe12e569d805d', // 2026-10-16 for 2026-10-15 3303   swisscom   Overcast
    '18d5ca2c975ffe056d161a0aa6915f3d9233e39c', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    '4192f32b139d4946cf2334e283cae19070260fa3', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    '52c18f2526abd9d5082b71b3801dc7a6566a05eb', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    '582fad179bf2828c100a15948087ec7aea18d993', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    '6601d8c8e906c6c1e81e181ed8ca94e11434d1f1', // 2026-10-17 for 2026-10-16 7922   comcast    Overcast
    '6d270852e26a56db815ef100bb5384091097993a', // 2026-10-17 for 2026-10-16 680    verein     podcast-corpus/1.0 (research archive)
    'ae29263a8f0d16e4b69b5290a077c8b4fbca4714', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    'cf92c38bb7fd3004dc6671220a18678d1b4c157f', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    'd82ab90a4bc2c45183a1b4f97ac6c3514699eb10', // 2026-10-17 for 2026-10-16 12271  charter    Chrome
    'e0d6a9ddcbc36f8c15078e98fa05c01460687b67', // 2026-10-17 for 2026-10-16 30600  metronet   Overcast
    'ef530d3fcc71e7b88f1f76838c341139110977eb', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    'f3dcb70e93ccb2e607296fdbd44977a920b839ef', // 2026-10-17 for 2026-10-16 154049 exatech    PodcastArchiver/1.0
    'ea60457b0d4fbe36a49668a11fc29d4b99b96c93', // 2026-10-18 for 2026-10-17 3303   swisscom   Overcast
    '1be3dadf2813cbda03cdef378cae10e3af9ed680', // 2026-10-21 for 2026-10-19 11427  charter    Overcast
    '23a7708fcd95617a8c55a34ffe7c97143329dc60', // 2026-10-21 for 2026-10-19 11427  charter    Overcast
    '2ca6892fa35c9e03775e5eeb9a9c5275a81d2b45', // 2026-10-21 for 2026-10-19 16509  amazon     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '3980f914700d4d38b12bef21e5f2ae10d17f64b8', // 2026-10-21 for 2026-10-19 3303   swisscom   Overcast
    '8ae349eefabf8fc6da66fc450102756ba27322a2', // 2026-10-21 for 2026-10-19 50266  odido      Apple Podcasts, Cast Lite
    '97c7670e853aab16c8519d306d522edd5e265793', // 2026-10-21 for 2026-10-19 3320   telekom    Chrome
    'db9ce51b08629241c60142484c891f4ad975b875', // 2026-10-21 for 2026-10-19 9351   ztv        Apple Podcasts, AppleCoreMedia
    'e98e11504e49c66f2aa32494a07880937c73906d', // 2026-10-21 for 2026-10-19 4134   chinatelecom Safari, Chrome, Edge, Google Podcasts, Firefox, Opera
    'f19063d8abb3cb66cc2122d5abaf68ef697e404c', // 2026-10-21 for 2026-10-19 7922   comcast    Overcast
    '3fdbac8a825b5a2832a304b82d1accc864e9add4', // 2026-10-21 for 2026-10-20 7018   att        Overcast
    '4e03866f8c1d814fc934243e921b745772d604bd', // 2026-10-21 for 2026-10-20 1257   tele2      Overcast
    '4e79da63df81c158d9e25cfe2d9035bcd217acf6', // 2026-10-21 for 2026-10-20 701    verizon    Safari
    '5d1363602c805e878bafca77af4b5479fce0c350', // 2026-10-21 for 2026-10-20 7018   att        Overcast
    '7437df27cf43612a5a64ce2a8abf0cb52a3b01ae', // 2026-10-21 for 2026-10-20 7922   comcast    Overcast
    '807086abf57fddd04ea68c438a9bce0b7f223c3b', // 2026-10-21 for 2026-10-20 20001  charter    Overcast
    '9708756b498a2910f6a4074a970d51025f105c2b', // 2026-10-21 for 2026-10-20 19122  estruxture Chrome, asr-multilingual-downloader/2 (research; contact peter), Mozilla/5.0 (compatible; asr-multilingual-downloader/2; research; contact peter)
    'df02893c57438d00edd030e096336dce4b4581e9', // 2026-10-21 for 2026-10-20 1136   kpn        Apple Podcasts, AppleCoreMedia
    'f7d25dc43b31028b42e12cd6319e5f1e730cf92b', // 2026-10-21 for 2026-10-20 6167   verizon    Overcast
    '57961d4a22cca5a3be4f700026b66cf07b925d7b', // 2026-10-22 for 2026-10-21 8075   microsoft  umia-indexing-feed-sample/1 (+https://github.com/umia-core/indexing-module)
    '6ab59ea7884d20217ab762102efac021836b0307', // 2026-10-22 for 2026-10-21 22773  cox        Overcast
    '717334927a5b0a174b477d35c23800f8939ce2f2', // 2026-10-22 for 2026-10-21 396982 google     AppleCoreMedia
    '76f6916d2e52caef223356a1b767ff1fb239354a', // 2026-10-22 for 2026-10-21 3209   vodafone   speedspeak-feed-survey/0.1
    '091bbeb221094d673857ed447e6748101a3d9239', // 2026-10-23 for 2026-10-22 3320   telekom    Edge
    'ab0e7d782e32932f0e8fbd0f0df950f595c8d2b9', // 2026-10-23 for 2026-10-22 14618  amazon     Reverb-Podcast/1.0 (+bcguardian.com)
    'bcd34dcc76bee17d2c02b6cdff2518fb19365c7d', // 2026-10-23 for 2026-10-22 19413  roanoke    Overcast
    '05253294e30f6953e6ba193a8f46db751ecb602f', // 2026-10-24 for 2026-10-23 208137 feoprest   Firefox
    '053472a107de863fef45b1e8be5230a7cdc508a5', // 2026-10-24 for 2026-10-23 55286  b2net      Firefox
    '36b8aa8e3aa41a9313f5f23f446e309ec028ce3a', // 2026-10-24 for 2026-10-23 1257   tele2      Overcast
    '5d7fade12bae85365b8706af6677b2f7fcff13f1', // 2026-10-24 for 2026-10-23 1257   tele2      Overcast
    '7763b2c20589fe4c98c308bb3f587ae6189b0c2e', // 2026-10-24 for 2026-10-23 55286  b2net      Firefox
    '9d7735c5b18c5f0fd3e2e284119699d1fb85ce6f', // 2026-10-24 for 2026-10-23 11878  tzulo      r2n/1.0 (+https://github.com/Buildtall-Systems/buildtall), Apple Podcasts
    'cbe424363a064b9c1e3b79ac6fa6deb684d24530', // 2026-10-24 for 2026-10-23 55286  b2net      Firefox
    'd234a76a04f0516c78d28013b6064dcdc39fc76c', // 2026-10-24 for 2026-10-23 1257   tele2      Overcast
    'fd73f74c86424e603b35b06644ade0b2d4eea6c1', // 2026-10-24 for 2026-10-23 5650   frontier   Overcast
    '192a5ff044d518ae195b6fe8137a9a087b8c731e', // 2026-10-25 for 2026-10-24 1257   tele2      Overcast
    'a3b93967538b60c5d5bc5a232eebe1a6dc4a8f35', // 2026-10-25 for 2026-10-24 1221   telstra    Apple Podcasts, AppleCoreMedia
    'f3ec33e3890e2a161cca958899c09e9bc0d7fb1b', // 2026-10-25 for 2026-10-24 14969  janestreet taddy-assets/0.1
    '09f413b8b6bbee1b64728f34343f811d66b269bc', // 2026-10-26 for 2026-10-25 1257   tele2      Overcast
    '0ac10fe5f557cb453b5984ff5a3d59247ffd27da', // 2026-10-26 for 2026-10-25 55286  b2net      Firefox
    '3586cfe54d8f6bb35cd52079c883406f884b6f15', // 2026-10-26 for 2026-10-25 214159 cherry     Firefox
    '94de57c4a8385e2b0db26c1ae1493d00a4141529', // 2026-10-26 for 2026-10-25 5089   virgin     Apple Podcasts, Apple Podcasts (Watch)
    'baee46f7f4c92840eb4627efa8887d5fcd6d8405', // 2026-10-26 for 2026-10-25 7018   att        Overcast
    'de5088c2ccbb76a8e00a93c4941b43605c1dc9bf', // 2026-10-26 for 2026-10-25 4134   chinatelecom Chrome, Safari, Edge, Google Podcasts, Firefox, Opera
    'e8821b9a86c2442319d6d3baf52dc25a6e4fbc6b', // 2026-10-26 for 2026-10-25 1257   tele2      Overcast
    'e96c6ce5779d5f4cf41cffff260e94974225ebd7', // 2026-10-26 for 2026-10-25 1257   tele2      Overcast
    '4c973542334fa6a5dd806c753fd8b40cffb3de1d', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    '5899bc6b93d409e0fd2baeb8ba454c01492c720e', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    '6af1792317679d53bcf00d75f882cfaf377294ce', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    '720b3cf818ea2f197d61daf26992bc7402d0f06c', // 2026-10-27 for 2026-10-26 3352   telefonica Lumina/1.4.5 personal RSS reader
    '7a3b9dee316acc3864c87e7226c63b63aa358508', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    '9863946d62aaa3c6a79c7d558276201ba4aa3444', // 2026-10-27 for 2026-10-26 1257   tele2      Overcast
    '9ddccc0f265071b37d757a4376a7ab962afc7573', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    '9ec98cee8517509fc6c87703cf40d41cf66646e0', // 2026-10-27 for 2026-10-26 7018   att        Overcast
    'bcd228d69dfdaa6178f37ffd661a380bd62c98c5', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    'bf3c50926ac8920d84c70f618b31cbeabf7d3a41', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    'dd6f6ba07e52109d503fa0964417eae04e534419', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    'ed827ef2cc251c70f4c6fbe5e6f0586a1c2191c4', // 2026-10-27 for 2026-10-26 208677 cloudtech  Chrome
    '10c630d0915cfcae72c707dc50a52cfbd218584a', // 2026-10-28 for 2026-10-27 14593  spacex     Overcast
    '11e1ca1539813c36982a14585bbcb5b242b676d9', // 2026-10-28 for 2026-10-27 4181   tdstelecom PodHaven/0.1
    '2998fcd619f5a12a0d35c82fa8b79f4e657ae447', // 2026-10-28 for 2026-10-27 1257   tele2      Overcast
    '2c47e29500d935acc899dce70cd9e4bb7da9e314', // 2026-10-28 for 2026-10-27 6079   rcn        Overcast
    '39ed523740ac2fea319efe66d3b53e99e532246c', // 2026-10-28 for 2026-10-27 3352   telefonica Apple Podcasts, AppleCoreMedia
    '6c53398836bfdba9caccc52dba5b9478c1bfe02f', // 2026-10-28 for 2026-10-27 7018   att        Overcast
    'a4c210597350de199470dde34d2716d842ae8916', // 2026-10-28 for 2026-10-27 208677 cloudtech  Chrome
    'ba3d34a1c0c001e6e7e759f3bd07d6dec9670a69', // 2026-10-28 for 2026-10-27 5610   o2czech    NigerianPodcastCorpus/0.1 (public RSS research acquisition)
    'd44c2da3c6b95bcca0fb4cfe24401d292318d729', // 2026-10-28 for 2026-10-27 55286  b2net      Firefox
    'd98a539f0ad1e2f88cf58168421fe6368915ec79', // 2026-10-28 for 2026-10-27 213220 delta      Firefox
    '25b3689063c9fb4a424e61479a2dbdc5474c7cca', // 2026-10-29 for 2026-10-28 132420 e2e        ChariotPodcastFetcher/1.0
    '419015316399b267a6352736305c0d93edcdca16', // 2026-10-29 for 2026-10-28 32167  lshiy      Chrome
    '4bae7deb854b502aaeb3fcfe3e53495b05f8fca5', // 2026-10-29 for 2026-10-28 32167  lshiy      Chrome
    '53afbd4bf5b04e9682699684abf64ad3007119ad', // 2026-10-30 for 2026-10-29 213896 uabcherry  Firefox
    '6933169b5fa260afdc67460fe29586bc498987f3', // 2026-10-30 for 2026-10-29 7018   att        Overcast
    '849aa896f80f247757e2c2baaab4926c1824c783', // 2026-10-30 for 2026-10-29 14593  spacex     Overcast
    'a709c2c4aa27fa6ebc9a7960e28334a60df4c327', // 2026-10-30 for 2026-10-29 786    jisc       Mozilla/5.0 (research)
    'b1e7e1a4ed30f16eee46de7be98b418f5b682a96', // 2026-10-30 for 2026-10-29 20473  constant   Chrome, Safari, Firefox, Edge
    'c9e7b3acb81de3f83c13de4c07737a7c1efe9327', // 2026-10-30 for 2026-10-29 7018   att        Overcast
    'ca30900ea8e5960f8cf7b80231a4f22368f41d87', // 2026-10-30 for 2026-10-29 20473  constant   Safari, Chrome, Firefox, Edge
    'cc5439beac97ce0a8aebbbf129920fb3e85c2136', // 2026-10-30 for 2026-10-29 1257   tele2      Overcast
    'd9375f64e5f65df8b48a2f151bd7238af715389e', // 2026-10-30 for 2026-10-29 7018   att        Overcast
    '15bcc35c93c598c09a8ef8b219c2e485294ef41a', // 2026-10-31 for 2026-10-30 25977  houston    Overcast
    '2a543c796ce791e2dc8dff475968af83bfdbc7a9', // 2026-10-31 for 2026-10-30 17465  asianet    Chrome
    '5832cf07e9c03ca39e0a907e66bee66ae4a0f704', // 2026-10-31 for 2026-10-30 51396  pfcloud    Chrome, Safari, Firefox
    'b930178be52b4c4f4b1900180db6ef279e765e29', // 2026-10-31 for 2026-10-30 1257   tele2      Overcast
    '1714e98b370fec8029e7098f33975b7e4b849308', // 2026-11-01 for 2026-10-31 140641 yotta      AppleCoreMedia
    '2895421dd5384410435ffd59ac66fb3436a413fe', // 2026-11-01 for 2026-10-31 8447   a1telekom  Overcast
    '29e0971c8cc0cbf17cd0ba0f95ca0e7fae6500a1', // 2026-11-01 for 2026-10-31 3209   vodafone   Edge
    '4222b75e2644904e3a272754a9c0c888585e639a', // 2026-11-01 for 2026-10-31 11426  charter    Mozilla/5.0 (X11; Linux x86_64) dsc-offline-archive (personal offline copy)
    '5af856abb19e951788c81796d22d1449e3c394b4', // 2026-11-01 for 2026-10-31 7029   windstream PodcastArchive/1.0 (personal homelab archive)
    '6b1d35ecb11c06cd20cca01eba3a3c4e915979f3', // 2026-11-01 for 2026-10-31 1257   tele2      Overcast
    '7bbf3087d0513e72622a07391f347366cd22258a', // 2026-11-01 for 2026-10-31 140641 yotta      AppleCoreMedia
    '83acfdfee044e77445833aaa77948a7fc988852e', // 2026-11-01 for 2026-10-31 3352   telefonica Overcast, Safari
    'b09a523b73a87cdace0d358438c865fa27cc8383', // 2026-11-01 for 2026-10-31 7018   att        Overcast
    'c9bdac072f8c33522e7b926b8d507e7b779fda42', // 2026-11-01 for 2026-10-31 1257   tele2      Overcast
    'f7537f626534c392a1f5f9894ccee148eed69aa9', // 2026-11-01 for 2026-10-31 7018   att        Overcast
    'fe4824336bdcae32235e994b097150668cb5f352', // 2026-11-01 for 2026-10-31 7018   att        Overcast
    '03f69f71d7c99974c1b744d6ba030631905260e0', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '0b6c520f5a5887c3774247bc38ec69962af5af0b', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '0c16829e4913338d8b93447285cbb3606e586905', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '1b3dc7f2833b15092ae7d103c1dec5c21f317a38', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '1e1090174802d9df6671bbeb9532522dbc418829', // 2026-11-02 for 2026-11-01 1257   tele2      Overcast
    '20d5465b5d131a7a56ff81d27253213596544b2b', // 2026-11-02 for 2026-11-01 1257   tele2      Overcast
    '494df35bfb07967f39cb87d5742e161fcacbf289', // 2026-11-02 for 2026-11-01 7018   att        Overcast
    '4950c830ae4f63b5e1326287ac81239a3918becc', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '73bb4e0e3c90f21c91aaa9dc9626e1cfc8606896', // 2026-11-02 for 2026-11-01 7018   att        Overcast
    '7a7b1c3b9f32fd3a81e55242425a29419b26e42c', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '7bc127afe1659eba1eb4f20dc55d9b63d652a4d3', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '7d733ba9f3cee3cd5d8897b52e711d10029112bb', // 2026-11-02 for 2026-11-01 216444 uabcherry  Firefox
    '8ae9a440028ab81306970c2c1a17bdfa3e5a7e6a', // 2026-11-02 for 2026-11-01 140641 yotta      AppleCoreMedia
    '8b9eacb46f21df9c7e2fc880d20694fd960a6b2d', // 2026-11-02 for 2026-11-01 19413  roanoke    Overcast
    '97be92d476898d5a94128452f453776c34e5e5de', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    'b1e7e2f46ddd4f12896f42ce9cca2bda478e2ee0', // 2026-11-02 for 2026-11-01 20001  charter    Chrome
    'bdf0af0d8d4d1af9301f2c0c90ab85c90095ca42', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    'dff7930a2d00b2b347a3cf4a87ddadc3df978470', // 2026-11-02 for 2026-11-01 5650   frontier   Overcast
    'e8b1187f77b5a77ad9e7f84e162c49196e1503fb', // 2026-11-02 for 2026-11-01 329038 welink     RadioMaster+/1.3.0
    'f0574ce761ed8578e83d0a3d7c326a6c6485ac33', // 2026-11-02 for 2026-11-01 208677 cloudtech  Chrome
    '53708af97b7c4767f2d9ce7028807f9aaf94f929', // 2026-11-03 for 2026-11-02 7922   comcast    podcast-archiver/1.0 (personal archive; +https://github.com)
    '547361e8da8c776e302ce1a7f2019ca5b4a025ee', // 2026-11-03 for 2026-11-02 396982 google     AppleCoreMedia
    '70abe196e740557305264c3654036312cece3446', // 2026-11-03 for 2026-11-02 1257   tele2      Overcast
    '71eebf2f41ba10629955aa798a495832c2d609cb', // 2026-11-03 for 2026-11-02 14593  spacex     Overcast
    '721e3e26ac12ee6c28af64f2d04386389e99dcee', // 2026-11-03 for 2026-11-02 396982 google     AppleCoreMedia
    '777a52649453ca55e5fc6d0fb105ba9809cc073d', // 2026-11-03 for 2026-11-02 396982 google     AppleCoreMedia
    '7ed393672c1a5c6821c3bc2ca3eaa84b1f88882b', // 2026-11-03 for 2026-11-02 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    '920c4f56731af053c694473e6d094b44e4c1f06c', // 2026-11-03 for 2026-11-02 15153  starvision DSC-Archive-Download/1.0, Apple Podcasts (Watch), Safari
    'ad2564d5c15fc8e660e98b88f2dc12686ada8550', // 2026-11-03 for 2026-11-02 8412   tmobile    Chrome
    'd25715c0ae303108c152b78a0e03f9d01aaff004', // 2026-11-03 for 2026-11-02 1257   tele2      Overcast
    'd9ef18330f1a198a1dc1d5215146cbe841a1bcd4', // 2026-11-03 for 2026-11-02 30036  mediacom   iCatcher
    'f94daa2ea16eaeeab42bccbf4a045d2610df2631', // 2026-11-03 for 2026-11-02 214159 cherry     Firefox
    'fda2feaec40cd9c50bdb059c8ac9e611838d55eb', // 2026-11-03 for 2026-11-02 7018   att        Overcast
    '11efa11f5ea9ccf5ac5ff1c547b7a0265a55e980', // 2026-11-04 for 2026-11-03 52362  servicios  AppleCoreMedia
    '8f3668d6f845b6d1a5bf1a815f038eaadde626a1', // 2026-11-04 for 2026-11-03 51396  pfcloud    Chrome, Firefox, Safari
    '9be23e75fc5d3de802561333207cf6a63933503b', // 2026-11-04 for 2026-11-03 7018   att        Overcast
    'a71131a94b83d41a93330603af4563bfe5ccfaab', // 2026-11-04 for 2026-11-03 7018   att        Overcast
    'd320e1a33551aa3a6a58ba17cdcfe8e21dfd1f75', // 2026-11-04 for 2026-11-03 14754  teleguatemala AppleCoreMedia
    '317593b094fd0c0ba8dbef422ac01488eb9d386d', // 2026-11-05 for 2026-11-04 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '3193944eb9c6f528ed1f8cc9b453398238ab2a7b', // 2026-11-05 for 2026-11-04 6805   telefonica Chrome, Edge, Safari
    '3b1aa9938492d83b519aee14c7ccca3333d3a5d6', // 2026-11-05 for 2026-11-04 396982 google     AppleCoreMedia
    '63020f09adaaa405e1b37fa416020f64afc4ecba', // 2026-11-05 for 2026-11-04 209    centurylink Apple Podcasts
    '68a33724eaf3ba4db7483cb9241c182baa05b723', // 2026-11-05 for 2026-11-04 7018   att        Overcast
    'a35d2ccdcc9c60d397f0e42be6272c201e3f7ac6', // 2026-11-05 for 2026-11-04 52362  servicios  AppleCoreMedia
    'b517f77eb8e3076f40912b35560e074ccfc5b5e9', // 2026-11-05 for 2026-11-04 21928  tmobile    AppleCoreMedia
    '3c9f3a710e189c561a91b6530764c7bd54b6f8be', // 2026-11-06 for 2026-11-05 701    verizon    Overcast
    '3e81bf35076d802e827e95f3a9c2d5fe0ecc4579', // 2026-11-06 for 2026-11-05 16276  ovh        Chrome, PodcastPipeline
    'b058d61c9d1b51758d4c791c80d468637b6641ad', // 2026-11-06 for 2026-11-05 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    'c7fd8a545c02d74a3218f493bdbde344e25a8db6', // 2026-11-06 for 2026-11-05 28573  claro      Overcast
    'd10f8de614b4dbce12092b35d04a4110cc239d6c', // 2026-11-06 for 2026-11-05 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    'dddedecdc0b9205a7e42435635e02f2c2ccea6bb', // 2026-11-06 for 2026-11-05 701    verizon    Overcast
    '1e91c8901f542525a2869046aa5f58181a31bb81', // 2026-11-07 for 2026-11-06 20473  constant   Chrome, Safari, Firefox, Edge
    '2935e838c8aa55eb01734f497385749936b377a6', // 2026-11-07 for 2026-11-06 16276  ovh        Chrome
    '29780f6dc378b4a3a75ddd43424692fbdb1a8cd3', // 2026-11-07 for 2026-11-06 402687 falai      Safari
    '34e596a1adbfea925bd2f83564bd1a75eba8f328', // 2026-11-07 for 2026-11-06 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '7150c2638a350a5fd95d6e7fe12a9d0c929aca6b', // 2026-11-07 for 2026-11-06 55286  b2net      Firefox
    'a8a1971af4bbf05b7d51369a60cf14c179853fcd', // 2026-11-07 for 2026-11-06 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    'c26723adbf5eb792149a5ac086f91bd5ab083841', // 2026-11-07 for 2026-11-06 1136   kpn        Apple Podcasts, AppleCoreMedia
    'd6f5651324b4b1a6dc56079ebcfeee7abbab49cd', // 2026-11-07 for 2026-11-06 8075   microsoft  Chrome
    'd89d120dbecf52b69ffd9b11859283f3bb42704f', // 2026-11-07 for 2026-11-06 402687 falai      Safari
    'dd01254a95da364d3707f29ec254dd79c3468316', // 2026-11-07 for 2026-11-06 680    verein     Firefox
    'f28893976892b8c703d4ea7a01ffa116d632311e', // 2026-11-07 for 2026-11-06 16509  amazon     PodcastArchive/1.0 (research audio collection)
    '0c00390c2527060688416173821f46fd846ef95e', // 2026-11-08 for 2026-11-07 20473  constant   Chrome, Safari, Firefox, Edge
    '0c72cd1a76bd6a10bed89cf971038a0f21a7f494', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '0c75a1bba95468e5c34d808204324e68e5a06ffd', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '1b2d82c0ad142baeec3727d838895d02153a2fb1', // 2026-11-08 for 2026-11-07 20473  constant   Chrome, Safari, Firefox, Edge
    '1f024c3571fd8d5b6c265b93bd4e311cb59d6606', // 2026-11-08 for 2026-11-07 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '22883502e164936274066c29eb81c4dc50e83c96', // 2026-11-08 for 2026-11-07 16509  amazon     iTunes, AntennaPod
    '232d0e90c510827b068483efc639472f632c4152', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '24b76cc85808ad22b4bd5e9f4894777caf5a44bb', // 2026-11-08 for 2026-11-07 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    '33dc8878ab1fe914605db7866be6e15a2d96dc0a', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '77f016b8d3ffe3bf627e4d61e7dec3183a3203d9', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '7b872b9fbaff2f5e4c04c707652cd44e4cd2158c', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '83880d55146c58ba76eb314c1caf775fcc5f07ac', // 2026-11-08 for 2026-11-07 21928  tmobile    Overcast
    '8a6d805df2d3b07168734b4fa6eca117a88ba489', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '924db746e28ed7845d0283d69620348567de6f88', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '9c7ad156d84791c208d9b27e56ff3e04257b1ff1', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    'b327dff4bae8e1b63a532b730d7c0890425e8d6f', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia, Apple Podcasts, Chrome
    'c9e4492cd18132206369417990fa46909361cceb', // 2026-11-08 for 2026-11-07 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    'cbc35227de20143e9dc7a5be9e2f88e50e9bf819', // 2026-11-08 for 2026-11-07 1257   tele2      Overcast
    'd17e98c40916aa7925f48dc3f14f79278be7d13d', // 2026-11-08 for 2026-11-07 20473  constant   Chrome
    'e1b8816cbc6f31c552d435b2ac103fb4e2e62e50', // 2026-11-08 for 2026-11-07 701    verizon    Overcast
    'f39cf56ae06d864b9290178b71eae9b3b46e58e4', // 2026-11-08 for 2026-11-07 680    verein     fzjuelich-bot, Firefox
    '1e7c086b418bcdc3e9c8dd77ba44db079bf621c0', // 2026-11-09 for 2026-11-08 1257   tele2      Overcast
    '20cdf91517361c59bb10b93a1cf307a416a62733', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '3575b6c3de63669cb8844c7dc1fb05154c9095e9', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia, Apple Podcasts, Chrome
    '3e17e7cd060a3634b9ac3b9901a72c5a26bd38ad', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '423e033559d4b42b1b3526d5c763c4dd80115817', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '5329056b2ab41d83d321ba858ffb4aa070a530d6', // 2026-11-09 for 2026-11-08 402687 falai      Safari
    '54ca9792499ec87886d39af8f5e9398f42d0957e', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '571c12d938da8c265a6a5b79f7e2a0e78a270066', // 2026-11-09 for 2026-11-08 402687 falai      Safari
    '64a40940f86cea4c0ffbd77036b4245662f756ec', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '70373748d334fad416ad58e70dbd756a9b28ea5f', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '750b50efa4fa99e8cdda611d118e1abf70219d9f', // 2026-11-09 for 2026-11-08 1257   tele2      Overcast
    '85c793cd57563784bf219e5764e242cfedc97a94', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '9301d28450feda22f850387449ad3da7054302e7', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    'b23a1f846057a8013a88e8289ae7159bb1d4d154', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia, Apple Podcasts, Chrome
    'b2c6a2b37ad5bc4a97ebce0e3186d0574a27610b', // 2026-11-09 for 2026-11-08 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    'b7a5bb487eafb21a36de86ad64717f939d00ead5', // 2026-11-09 for 2026-11-08 33363  charter    Overcast
    'c6c2bb3d71e9cf029949481d5ef9e85c4e3fb7ae', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'd3301278554f6de3c78f5830b90bbcaeb4ed7a44', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    'd8baf7da3c809c75bf3003459415e0b4ddf8eb86', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    'f25de802a6a0f56e3cb1b6dc46d11a69b1ff1d69', // 2026-11-09 for 2026-11-08 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '11c14f4e7751c5a2a71f709bb638a51c1de62701', // 2026-11-10 for 2026-11-09 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '19dad35119c53c25984fcaf7f114633440e62c6b', // 2026-11-10 for 2026-11-09 1257   tele2      Overcast
    '2b835c19cb3c72870ac065254f8eb155032ef85e', // 2026-11-10 for 2026-11-09 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '882bdfa1ff15f9eece44d8d63e3ea768e6f3c280', // 2026-11-10 for 2026-11-09 7922   comcast    Overcast
    '88eee2b0d79054c7b6e51584cee7f8431be60dba', // 2026-11-10 for 2026-11-09 7018   att        Overcast
    'd1d2aaf68fcbe6b17b5cb41b5a1e7a74e434b613', // 2026-11-10 for 2026-11-09 53366  tillman    Overcast
    'd7ac5798e749f2f055628bec75e2302ce06149dc', // 2026-11-10 for 2026-11-09 402687 falai      Safari
    'da7b963704f54d9f9af365f2a6a87e57852bcf4e', // 2026-11-10 for 2026-11-09 21928  tmobile    Overcast
    'e0445ff60779e50c41aeb467fc8e8373cf9c15d9', // 2026-11-10 for 2026-11-09 32990  eastcentral BibleStudy/1.0 (+https://biblestudy.hive-project.com)
    'e9632518508ce3d83771371bb9f542a24c5fe8f1', // 2026-11-10 for 2026-11-09 396982 google     Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), AppleCoreMedia
    '02b3316d15492ef79bcf5e75401fa325b8914f96', // 2026-11-12 for 2026-11-11 16276  ovh        PodcastPileNativeArchive/1.0
    '15369231da1f27151a574050eac4480f946bd544', // 2026-11-12 for 2026-11-11 396982 google     AppleCoreMedia
    '22f70c3ce3307afc0d72a87c67cd8fa151d3e2b1', // 2026-11-12 for 2026-11-11 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '3d908e09c072b4ba31a1ad26ecfa6215b0c12483', // 2026-11-12 for 2026-11-11 8528   renault    TrackP-research/0.1
    '4c89ba0e9215c924b166ad51b9c1238979e35441', // 2026-11-12 for 2026-11-11 399252 cvecfiber  Overcast
    '4d7bdd14a3654c58538d54bbf7c0c1935f3dc772', // 2026-11-12 for 2026-11-11 24940  hetzner    PodcastPileNativeArchive/1.0
    '5427f6f2eff015d2d939fb9ebb70e42e593c7ff6', // 2026-11-12 for 2026-11-11 202321 institut   Chrome
    'c0f28170327fa9410030ee71d05b535ecb5c771e', // 2026-11-12 for 2026-11-11 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'c4652dbb128446fc70faaf9247e77781237d2528', // 2026-11-12 for 2026-11-11 24940  hetzner    PodcastPileNativeArchive/1.0
    '10a4edf798a0194f50b50bd199ee2b4c8b8a3f37', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '220b7d16c7d29e05a502943301786ef71fd95e58', // 2026-11-13 for 2026-11-12 701    verizon    AppleCoreMedia
    '319638a4e86e269c48cd9f8e09e4c9f56030a736', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '436278510a4f017351499410c2054e8cf889a5c1', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '4c203cbb3e4b97e8d701b2cc8f7974e8f9d83282', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '55b46ec236453abeb416b7d166e547edc8e85f6a', // 2026-11-13 for 2026-11-12 3303   swisscom   Overcast
    '5a23b474a799fb9cf7d7794e7d24bb207cc8c432', // 2026-11-13 for 2026-11-12 1136   kpn        Apple Podcasts, AppleCoreMedia
    '64762765f13115d8815fed4b435dd9465e1a5c88', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '7872181655f958d5b4729b44e1f2099b2bd206e5', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '8168a0f9a07dcb75740e7c8289dd6014bcb19b99', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '8c539e5c09aa1515b29e2474c0b2de3ce6bc81bb', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '933a30c2f98604c10bd7365eca46701d5a4c470b', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    '9b2dad0744e576d48d074620e8f4fa19bd7ca3f0', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'a94b86f20558faf2abcaa6658bd9c18778bc6671', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'c9239c4a2b829c0990c6b126fd2be3cd4717be8e', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'de52108bc0fcee28fdf70ac6ace00fb21b5180b1', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'e059d0403adac2d4c0e3f46e5bfd52d9bb0d76a6', // 2026-11-13 for 2026-11-12 3356   level3     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0), Apple Podcasts, Chrome
    'eddbdd28b932a877c07ac0f64e0f7e89d81a8611', // 2026-11-13 for 2026-11-12 48602  connect    Chrome
    '19c05628e8f6cd47396024430d3edb0f4ad49e4e', // 2026-11-14 for 2026-11-13 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    '262ad50979d9220c321868d3293efb4c543e7241', // 2026-11-14 for 2026-11-13 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    '4b60e4edc67291011fd70ee090d68d7f2fe30888', // 2026-11-14 for 2026-11-13 201838 community  Firefox, gPodder
    '4dec85a3c84b916c8f3b9d7450506ceff4f2edd1', // 2026-11-14 for 2026-11-13 51396  pfcloud    Chrome, Firefox, Safari
    '9e462b70885ed3793eeff9c2c857d909b4434632', // 2026-11-14 for 2026-11-13 7488   cnserver   Mozilla/5.0 (X11; Linux x86_64) BibleStudy/1.0
    'a8870ae1fd1e4a2ac652c52ba18717df2d2abfc8', // 2026-11-14 for 2026-11-13 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    'c5683310815f468a1600d98bd2181e657f894152', // 2026-11-14 for 2026-11-13 7922   comcast    Mozilla/5.0 (Windows NT 10.0; Win64; x64) NoAgendaArchiver/2.2, Windows PowerShell
    'efa154c54857934c62186ef14c00c7e34f144ea4', // 2026-11-14 for 2026-11-13 396982 google     AppleCoreMedia, Mozilla/5.0 (compatible; PodcastAudioDownloader/1.0)
    '314090fc2bb80ce715b975acad8efbc68bfa7df6', // 2026-11-15 for 2026-11-14 402687 falai      Safari
    '5996de140296e6e850bf931c442acdca2c6b7cba', // 2026-11-15 for 2026-11-14 402687 falai      Safari
    'a07a88712fd54429de678ad026bf5eb6966e526d', // 2026-11-16 for 2026-11-15 7922   comcast    Overcast
    'a23a45032030c46eca7b81002c8a785eaa1fb11d', // 2026-11-16 for 2026-11-15 3303   swisscom   Overcast
    '15c73bae745ba4a20a2ddfb83472a07f6c1990bc', // 2026-11-17 for 2026-11-16 8151   uninet     Overcast, Pocket Casts
    '755ebd3cda0947e2c9b190e27d73faf521ed1997', // 2026-11-17 for 2026-11-16 5650   frontier   Overcast
    '793437f8b374382c1a828d1622ec5b8b1b95a8ee', // 2026-11-17 for 2026-11-16 4812   chinatelecom EnglishPodcastRSSCrawler/1.0 (+RSS metadata collection), Safari, Chrome, Google Podcasts, Edge, Firefox, Opera
    'cf331e0a054496f734ea49c00b63dc86a0de0a27', // 2026-11-17 for 2026-11-16 17465  asianet    Melo/1.0 (+https://themelo.in)
    'd2ab463388ac583911249bd20e88aa67838ae293', // 2026-11-17 for 2026-11-16 6167   verizon    Overcast
    '59a010044a36b2d646fbbf6dc45a234b6e979dcf', // 2026-11-18 for 2026-11-17 400238 pieg       Chrome
    'f9c03c8cce8f633bbb41c1e14ac6e4990d252a0b', // 2026-11-18 for 2026-11-17 212238 datacamp   Dalvik, AppleCoreMedia, Apple Podcasts
    'b3559a0b42b43f5185fb254f7d87791a045bf876', // 2026-11-19 for 2026-11-18 31615  odido      Apple Podcasts, AppleCoreMedia
    '76de25e6de8c3d6f73942073578d6d3c9e38b44b', // 2026-11-20 for 2026-11-19 8412   tmobile    Apple Podcasts automated checks, audiobookshelf
    '7f37a45a0afde0f5bf70523e521026ef5948832d', // 2026-11-20 for 2026-11-19 132203 tencent    Mozilla/5.0 (ListinUpPodcastArchive/1.0), AppleCoreMedia, AudioXL-MediaRecovery/1.0
    'afbea7d098065b50d40d85594aa1098706ec19e6', // 2026-11-20 for 2026-11-19 3320   telekom    gPodder
    'd5f2b6892102a5370d77916d0dd063ba258ec9d1', // 2026-11-20 for 2026-11-19 19413  roanoke    Overcast
    '14854d354d79596606f954ae768d1380b9f8a6d2', // 2026-11-21 for 2026-11-20 1136   kpn        Apple Podcasts, AppleCoreMedia
    'c064c61bde28cbb495afadfb1fb086637d7b664e', // 2026-11-21 for 2026-11-20 22773  cox        Overcast
    '356826dd5ea7ee6a9c08b1f5e4a5bf77615e9449', // 2026-11-22 for 2026-11-21 34977  procono    Apple Podcasts, stagefright, Podcast Addict
    '4cab5fcbde1c85a31cd78530a6be8c5f76797bd1', // 2026-11-22 for 2026-11-21 1136   kpn        Apple Podcasts, AppleCoreMedia
    '06ff7e57537185af48326a5bc05afb670ebf1328', // 2026-11-23 for 2026-11-22 9506   singapore  Safari, Apple Podcasts
    '08662472f7cb5ef3a8b068bce2b1091fca8486d3', // 2026-11-23 for 2026-11-22 209    centurylink Safari, AppleCoreMedia, ExoPlayer (Android), ffmpeg, Puppeteer, Chrome, Mozilla Bot, Mozilla/5.0 (podcast-player-check), curl
    '117ea7cba7edbab33a0c733e5d00a82b49a632cf', // 2026-11-23 for 2026-11-22 212238 datacamp   Chrome, Apple Podcasts automated checks, audiobookshelf, Mozilla Bot, curl, AntennaPod
    '34afe7fd5ddac573c6bf46ba9d7e16fecc3f8118', // 2026-11-23 for 2026-11-22 1136   kpn        Apple Podcasts, AppleCoreMedia
    '6999f6dfc78a40ae3ac413c480e50ea623bb10a9', // 2026-11-23 for 2026-11-22 7922   comcast    Overcast
    'ec5b63d800cd9a8f124f791813acf445e57cc001', // 2026-11-23 for 2026-11-22 20055  wholesail  PodSync/1.1 (Raspberry Pi podcast downloader)
    '00abe2b2882838fa0ed2d60e5cc5bcda839cd427', // 2026-11-24 for 2026-11-23 7922   comcast    Overcast
    '1eaa528b00b5a24d1d957ed8b89f38ad68ffebbe', // 2026-11-24 for 2026-11-23 3356   level3     Apple Podcasts, Apple Podcasts (Watch)
    'e5e91d1a3364d9b6dd5804098c59996478b51ffa', // 2026-11-25 for 2026-11-24 7922   comcast    Overcast
    '73f60a7c943e5a050c7f09ed3128f43b3a47ae07', // 2026-11-26 for 2026-11-25 680    verein     PodcastAudioResearch/1.0 (+RSS enclosure downloader
    'd5c100f8c43ec161d66de3b54007ef87fd088d50', // 2026-11-26 for 2026-11-25 7922   comcast    Overcast
    '0e0a58e1aaf253f12f363e54d3088569c021beea', // 2026-11-27 for 2026-11-26 212238 datacamp   Mozilla/5.0 (compatible; PodcastFeedReader/1.0)
    '2070d146d7779b36f9e957a3c9a7fd8b751c1a7f', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '20903919d8e66c5bd643cd77f8eb484165c04b78', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '246d782fc75861a389c5aea53123e8ea80357fd8', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '2c5400474e9651f936218b2fd4f07bf84c70e6cc', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '31f8a455eee15bd6f813bfada2a6f351520d5aaf', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '53c8934841a6e45b480d8b799b6daaf3b6cc6a2a', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '6f00d98e7dde445c77e2847f9695fc52b9bd6538', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '8004a3a839bb00400921f4c8f4f735396e5a50dd', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '80ea254dbcacd0e5ec442008224461313eb3903f', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '80fab305b54a8f18b2b53ae56f531bead4aa0a81', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '83cbacca64d18e2ea93d2f6972f7c260e9b9bc06', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '8a435f9699740c16d6f8c7d2b1df58479659d523', // 2026-11-27 for 2026-11-26 7922   comcast    Overcast
    '8d96d9eed9f0a7e9bfb7b763ff600fccda87427e', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    '9c151c87ec64d2e7faedb85ad4bc88d541758d76', // 2026-11-27 for 2026-11-26 212238 datacamp   Mozilla/5.0 (compatible; PodcastFeedReader/1.0)
    'a0cbacc835e3195b4fbbed0c0bec02ea407f915b', // 2026-11-27 for 2026-11-26 11878  tzulo      Mozilla/5.0 (X11; Linux x86_64) podmirror/1.1 (personal podcast client)
    'a6d83847c510d8a9e391b9c8bc26ece35fed8d36', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    'abb917223133342b04ef6cb9f15d9e107e0da824', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    'bceef8e4b4c5e1695f8b17f8ce7d5956d480de4a', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    'be63c093f00094005927159e630ce083c8d90f3b', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    'c03e5f8d7c1e5095e8639f25776eeb33af532bf1', // 2026-11-27 for 2026-11-26 20473  constant   Chrome, Safari, Firefox, Edge
    'd251957d5df3df9473ee3d35f91e56714920be03', // 2026-11-27 for 2026-11-26 3352   telefonica AppleCoreMedia, PrestoCast
    'ee7aba236a5b516b30a070dcc6fdeb19620d82b1', // 2026-11-27 for 2026-11-26 11427  charter    Overcast
    '35a3caff8dbefbfe93726f90ed137f048c5407c3', // 2026-11-28 for 2026-11-27 63023  gthost     Apple Podcasts, Spotify, AppleCoreMedia
    '46cb3f1fa989c2ecd223764a096cbe6969fe84e9', // 2026-11-28 for 2026-11-27 680    verein     PodcastAudioResearch/1.0 (+RSS enclosure downloader)
    '95b8957635c93460da953a2715306cb2b24ec3f9', // 2026-11-28 for 2026-11-27 213790 limited    Chrome
    '9687acfcf83e2e4dee1b4800d28a347e6d22db6e', // 2026-11-28 for 2026-11-27 62240  clouvider  Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) podcast_dl/1.0
    'a54b10e33bac282a928f7e3b680bfde5e449d756', // 2026-11-28 for 2026-11-27 11427  charter    Overcast
    'ada7f27a604ff8bb009c5535c4599b1ca3b595ab', // 2026-11-28 for 2026-11-27 7922   comcast    Overcast
    'bd14b8ea5f4e5d307464b61b19ed54aa00f21dea', // 2026-11-28 for 2026-11-27 680    verein     PodcastAudioResearch/1.0 (+RSS enclosure downloader)
    'bf385113fda137f0652a4db1d273f01e0ab83629', // 2026-11-28 for 2026-11-27 3320   telekom    gPodder
    '3689e12530088c13db3972af92bac70e394d71e6', // 2026-11-29 for 2026-11-28 19413  roanoke    Overcast
    '54029071af7164224fa58df2bd187f67b2285028', // 2026-11-29 for 2026-11-28 50971  jhcomp     VLC media player
    'd5f28417ca13b78bcc56b19070acda0b6e51cc3d', // 2026-11-29 for 2026-11-28 18106  viewqwest  Apple Podcasts
    '3c1a1f9fd38527c4e2681178568b779e1f368b2a', // 2026-11-30 for 2026-11-29 7922   comcast    Overcast, Pocket Casts
    '775518c28457331d35823085b59dc0f8ce412844', // 2026-11-30 for 2026-11-29 200023 qonnected  Apple Podcasts, Apple Podcasts (Watch)
    '85e06dac87639937cb4b9a760cafec34afa6118a', // 2026-11-30 for 2026-11-29 19108  optimum    Mozilla/5.0 (podcast client), Mozilla/5.0 podcast-client
    'b9a90435b4c83c11ae22ff20a616a3d5638d4af8', // 2026-12-01 for 2026-11-30 11427  charter    Overcast
    'bd575d80ac1243bf9175b68f60dc9353a3662a69', // 2026-12-01 for 2026-11-30 7922   comcast    Overcast
    '31d6319a9207230280596a0fba9ba888b1bb983d', // 2026-12-02 for 2026-12-01 8412   tmobile    Chrome
    '326cad859d1204649e4bf228872443ea7edbe8a0', // 2026-12-02 for 2026-12-01 11427  charter    Overcast
    '4e9c6a093e0a038ec8cdc4d5028df0fbb9347e45', // 2026-12-02 for 2026-12-01 7922   comcast    Overcast
    '73fe1c7b550be159526306e93eccb8868ae33cad', // 2026-12-02 for 2026-12-01 20001  charter    Chrome
    '10bc5fa3b622d9a9363627fc8427faa4ea37e0be', // 2026-12-03 for 2026-12-02 12129  123.net    podcast-pull/1.0 (+personal podcast archive), Apple Podcasts
    '1aaba2962e04caedff87a40280f1e644e2bd279c', // 2026-12-03 for 2026-12-02 1257   tele2      Overcast
    '455b559867e51fcfc5fe005217483e654e1d6505', // 2026-12-03 for 2026-12-02 1257   tele2      Overcast
    '522f0e424b18fb836272520b296c716facb4a7f0', // 2026-12-03 for 2026-12-02 11427  charter    Overcast
    '55b9569477f43f38c623a13a9e53d0795f1b122a', // 2026-12-03 for 2026-12-02 28573  claro      Overcast
    '66868e5e87be199b0566a2d2b3738ffe51851e76', // 2026-12-03 for 2026-12-02 20115  charter    QUILL Cast/2.0.0 (podcast app; +https://www.quillforall.org)
    '82f2450d2915c0b6bfc641efeef12526750254fd', // 2026-12-03 for 2026-12-02 37457  telkomsa   CastBox, Apple Podcasts
    'c7e85f7ba2b6f91dc2fa5be85397308e7a585c86', // 2026-12-03 for 2026-12-02 7922   comcast    Overcast
    'cff5e9bc6ea8a4e68041ecab2c7ed4b913f1e103', // 2026-12-03 for 2026-12-02 11427  charter    Overcast
    '54f617b8018e5c74e142ba9933ff657aa275a54e', // 2026-12-04 for 2026-12-03 3320   telekom    IssueChecker/1.0 (podcast feed reader)
    '688fd0d937192bc01cd1d356d79f7c880a718645', // 2026-12-04 for 2026-12-03 11427  charter    Overcast
    '87829daa52f7830ee305520817f580be1d63eb7f', // 2026-12-04 for 2026-12-03 7922   comcast    Overcast
    'b9a84701449269fb4a06d3d42eacd0fd76590d59', // 2026-12-04 for 2026-12-03 22773  cox        Overcast
    'f16c04e159c16b9bad2a702b14168c2effe15902', // 2026-12-04 for 2026-12-03 14618  amazon     DeepDuplexDataFactory/1.0 (+https://github.com/deepduplex)
    'fa3f6da47dccc124ce4d49d41d73c2b675b731c4', // 2026-12-04 for 2026-12-03 19413  roanoke    Overcast
    '025b441442f717f8dcb438acceeccfb9fba1523a', // 2026-12-06 for 2026-12-05 202306 hostglobal Safari
    '571201d3178a0eb0ab2fc48ef1f3132bb7f17756', // 2026-12-06 for 2026-12-05 40021  contabo    Drupal/11.4.14 (+https://www.drupal.org/) GuzzleHttp/7
    'a65f51e31bcf797f21d9586c1e6dc67feb5f8c83', // 2026-12-06 for 2026-12-05 19122  estruxture Chrome
    'fe55ec217b14a4e9b388ebb73b249e2d9672130a', // 2026-12-06 for 2026-12-05 32133  tingfiber  Overcast
    '0ffcd5e524dd6e81185b1d50feddaf1011f6b822', // 2026-12-07 for 2026-12-06 31898  oracle     Chrome
    '186f283211232e052025ac8d0de011146448616f', // 2026-12-07 for 2026-12-06 7018   att        Overcast
    '4c0686ee1cd4d0c651ab9b2db689595ca2de3367', // 2026-12-07 for 2026-12-06 31898  oracle     Chrome
    '8ac4d12e7f655e3b28977da7e35fba6836fc21ae', // 2026-12-07 for 2026-12-06 31898  oracle     Chrome
    'c4d4892d03263d028d6a8c6eb9f52d862fef6243', // 2026-12-07 for 2026-12-06 208137 feoprest   Safari
    'c6073338ab1525e2ae69eb08d0615bc7c9626d60', // 2026-12-07 for 2026-12-06 1221   telstra    Mozilla/5.0 (Windows NT 10.0; Win64; x64) podtag/1.0, curl, Overcast
    'c93aff029f6e4ee8726280f9df29c3a5ea5e05af', // 2026-12-07 for 2026-12-06 8075   microsoft  Internet Explorer, Edge, Firefox, Chrome, Opera, Safari, Mozilla/4.78 (Windows 2000; U) Opera 6.04  [de], Mozilla/5.0 (Windows NT 5.0; U) Opera 7.21  [en], Mozilla/5.0 (Windows NT 5.1; U; en) Opera 8.0, Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.9.2.1) Gecko/20100122 firefox/3.6.1, Mozilla/5.0 (Windows ME; U) Opera 6.05  [de], Mozilla/5.0 (Windows NT 5.0; U) Opera 7.11  [en], Mozilla/5.0 (Windows 98; U) Opera 5.12  [de], Mozilla/5.0 (Windows NT 5.1; U; de) Opera 8.52, Mozilla/5.0 (Windows NT 5.1; U; fr) Opera 8.51, Mozilla/5.0 (Windows 2000; U) Opera 6.04  [en], Mozilla/5.0 (Windows NT 5.1; U; pl) Opera 8.54
    'e34c6ce3f78818ce8d0681b27712003828c87567', // 2026-12-07 for 2026-12-06 31898  oracle     Chrome
    '4a8c868343cb1013f3e20e265e81494957ac0aa4', // 2026-12-08 for 2026-12-07 852    telus      Overcast
    'aa37e5c96c8ced3901e6396185a9e0add2e0f5f2', // 2026-12-08 for 2026-12-07 1257   tele2      Overcast
    '01970ffeb7b94aa9642ac24fb089a256fe8706bb', // 2026-12-09 for 2026-12-08 1257   tele2      Overcast
    '650fdbc6d592f7327cc897e43db3537ed0b1bb66', // 2026-12-09 for 2026-12-08 401319 tensorwave Mozilla/5.0 (compatible; podcast-archiver)
    '73b2ed7dd584a5075fa2b5ea0b90a23be3e8088b', // 2026-12-09 for 2026-12-08 1257   tele2      Overcast
    '8c2593cf57ea91a1d2c86ff07fbd0d2811cacde0', // 2026-12-09 for 2026-12-08 20115  charter    Overcast, CastBox
    '9053c22b0c54402cb00df3d598bddf9ffc6b4d23', // 2026-12-09 for 2026-12-08 1257   tele2      Overcast
    'ad8508017e8b667c8dece07eca7feff07abda39e', // 2026-12-09 for 2026-12-08 401319 tensorwave Mozilla/5.0 (compatible; podcast-archiver)
    'b63adad54e503b95e84998800e12c780b7509dcc', // 2026-12-09 for 2026-12-08 1257   tele2      Overcast
    'b886b1e0020943e400cfb222329c350179fc71d7', // 2026-12-09 for 2026-12-08 207201 normann    AppleCoreMedia
    'ba63f8177aaa2a4989faccf02cd6b93a295ef838', // 2026-12-09 for 2026-12-08 401319 tensorwave Mozilla/5.0 (compatible; podcast-archiver)
    'dffeb383198ada0abd163d8c79d1daca710af65c', // 2026-12-09 for 2026-12-08 208172 proton     MediaMonkey, Chrome
    'e69604e0480e66595295ba19ad19a7ad96c606ed', // 2026-12-09 for 2026-12-08 852    telus      Overcast
    'f3f74b625c382bb7bc4239156d78bcd00181c0b0', // 2026-12-09 for 2026-12-08 401319 tensorwave Mozilla/5.0 (compatible; podcast-archiver)
    '1f340c1bfafc7dd955bf78ab42855c05341e747e', // 2026-12-10 for 2026-12-09 7922   comcast    Overcast
    '2101cf3256fd38c2887f371e7340cdaf0dad3f7f', // 2026-12-10 for 2026-12-09 852    telus      Overcast
    '03d1705fbdc26e4af6bd6ffd6d5c8c11d21c1c2f', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '063809d840c26fd749ea0797909d219246b0a350', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '245b4f9dffaa806de358be0f74eadfef42a76cff', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '2f738878b7097ebd6cbdff42b7c5b9da128495fe', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '405bb67940ab7dac468a0734ea16e735fd82e635', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '47829a7221bde6675b306920785811ddb82c71f0', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '4e643dd7cf7ff67b0b5d03422e4c4b7c410ef561', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '564a8e7c1396015319d554b5027eab4a8f8b7360', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '5754dbc71a6ecd21660b5b54d4d35d035af6a43d', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '5e880d68fa0344e739a0e66a7e25e86f2362277c', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '605d4cff15c805dd0174b2ea643f757e58fa0a4b', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '661115f8c001cb2612ba594c9ebb74f8e06c9903', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '6d76170234a49669cc03ba0fd26bc482bd59d162', // 2026-12-11 for 2026-12-10 14593  spacex     Overcast
    '74ca1acbe754bd9996724d50670927824d805830', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '78951ecc4619e6c361a8a862772e6eb8dbbb7176', // 2026-12-11 for 2026-12-10 12322  freesas    Chrome, AntennaPod
    '8121958efdcc33746ddb06c44fb53349b146691e', // 2026-12-11 for 2026-12-10 52362  servicios  AppleCoreMedia
    '86aaa3cb070f74710efe0010fb36481f7ab4f349', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    'b639f90a9fe28c795fffbcf1ce24a48eb2b23221', // 2026-12-11 for 2026-12-10 204428 ssnet      Firefox, Internet Explorer, Chrome
    'bf65334afc949e5b383c9f0a4e1f1d8fd69b5e85', // 2026-12-11 for 2026-12-10 1257   tele2      Overcast
    'c89b9fbdda20eaf283cdc9c684891c85d526de9d', // 2026-12-11 for 2026-12-10 4181   tdstelecom Overcast
    'c8be22354dfb783f87c3c55887ca5b8eb16e5929', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    'ca15dab2678d3ec656a0544eb902695ca77b2ec3', // 2026-12-11 for 2026-12-10 7922   comcast    Overcast
    'cfc0a6202d39b839eca00df06fb0819ffc901dcd', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    'd15ffe9011755439698de52518e25d5ced66698a', // 2026-12-11 for 2026-12-10 852    telus      Overcast
    'd596a3044404ff6faa781c317a8989f4fdc7bd91', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    'de76357dd956b3bd69972d5fc4f1704b5682ca8e', // 2026-12-11 for 2026-12-10 208172 proton     gPodder, Pocket Casts
    'decdbd6d4cc0cc85d4e03341d5a9a65570a42304', // 2026-12-11 for 2026-12-10 1257   tele2      Overcast
    'e47d5686119e63bb3c9e23f22eb52b6fd255eec2', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    'ead6c7aedab6a42290dacdd52626a6d0b8c9da5c', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    'f2508a4e83dd2f240f164482822730cf12de704e', // 2026-12-11 for 2026-12-10 50266  odido      Spotify
    'f80f59e8db33517d471cf7e75908ef65b7380730', // 2026-12-11 for 2026-12-10 20473  constant   Chrome, Safari, Firefox, Edge
    '03db2681e03cdfe4d9cdc4a56e85050c3c0d6f50', // 2026-12-12 for 2026-12-11 1257   tele2      Overcast
    '11b73963eaa069af5b5d74cb49d4cb31363c1b29', // 2026-12-12 for 2026-12-11 1257   tele2      Overcast
    '156c0869bd9421263e7646e44cb0f60c6038d1f2', // 2026-12-12 for 2026-12-11 52362  servicios  AppleCoreMedia
    '3d17bfbe0395eedfeaf8b04ef6a4571abb5b9d27', // 2026-12-12 for 2026-12-11 52362  servicios  AppleCoreMedia
    '561edb13e605517227dc7cccefa22e4b323c291b', // 2026-12-12 for 2026-12-11 714    apple      AppleCoreMedia
    '5aba8fdb2df4e5f4d687c1fb067a7d81c216a607', // 2026-12-12 for 2026-12-11 7922   comcast    Overcast
    '63fa8f040ac1bf6ec9177d3ae61553c23afb4097', // 2026-12-12 for 2026-12-11 21928  tmobile    AppleCoreMedia
    '6aae61f5004467cdf824d2cef5c820b943f09322', // 2026-12-12 for 2026-12-11 52362  servicios  AppleCoreMedia
    'eae570948ac8081932eda868c0c67c531d4c4764', // 2026-12-12 for 2026-12-11 52362  servicios  AppleCoreMedia
    '0cbc3f1908a6c61694abb6e5bd265d063862ef50', // 2026-12-13 for 2026-12-12 1257   tele2      Overcast
    '6c0e234eafce37372070ac1474cac354b89f3184', // 2026-12-13 for 2026-12-12 402909 verdacloud AppleCoreMedia, Apple Podcasts, Overcast, Pocket Casts
    '7c0d33a7e19de8ee43072e834cd868c6ba4cfb48', // 2026-12-13 for 2026-12-12 852    telus      Overcast
    'aa9d57840fa4fb7000fdbdba8b6c1cdf79e1178a', // 2026-12-13 for 2026-12-12 7922   comcast    Overcast
    'f9d905a5c2dbf6d1888c41e2fa3989e907f52d21', // 2026-12-13 for 2026-12-12 140641 yotta      AppleCoreMedia, Pocket Casts, Apple Podcasts, Overcast, ffmpeg
    '031660a4ea8434f23173394e31c677fe445bbeb3', // 2026-12-14 for 2026-12-13 395139 nypresby   RESEARCH-01/1.0 (private research podcast reader)
    '791ae0ee13b7289a60cb8966db54aa177d3d8436', // 2026-12-14 for 2026-12-13 7922   comcast    Overcast
    '8991294ec195fd555b8c34f777a5009999f968e6', // 2026-12-14 for 2026-12-13 53735  irenca     Overcast, ffmpeg, Pocket Casts, Apple Podcasts, AppleCoreMedia
    'b62cb4ad8b4e33ef305dd3932d1b559608d99d41', // 2026-12-14 for 2026-12-13 53735  irenca     Pocket Casts, Overcast, Apple Podcasts, AppleCoreMedia, ffmpeg
    'd87dc543542b645c421794aaa30728782832f4bc', // 2026-12-14 for 2026-12-13 1257   tele2      Overcast
    '029f2620de2f5122e7737dc7de18169609cec9bc', // 2026-12-15 for 2026-12-14 59437  northern   Overcast, Apple Podcasts, Pocket Casts, AppleCoreMedia, ffmpeg
    '0d70c758d25bfafef83cda9d71fc93e10fcb8ccf', // 2026-12-15 for 2026-12-14 59437  northern   AppleCoreMedia, Overcast, Apple Podcasts, ffmpeg, Pocket Casts
    '126a079d13a9d2fccf9b009240b661fb2b03cf03', // 2026-12-15 for 2026-12-14 59437  northern   ffmpeg, Pocket Casts, AppleCoreMedia, Overcast, Apple Podcasts
    '14b9d9ad18032eb3287debcda997168e982663dd', // 2026-12-15 for 2026-12-14 1257   tele2      Overcast
    '15e4b5f527832b0d99e00ca0f17d5ccd7ef7722c', // 2026-12-15 for 2026-12-14 59437  northern   ffmpeg, Overcast, AppleCoreMedia, Apple Podcasts, Pocket Casts
    '165a53c9e5822b21d581ecfa22ec7d459605a29d', // 2026-12-15 for 2026-12-14 53735  irenca     Apple Podcasts, Overcast, AppleCoreMedia, Pocket Casts, ffmpeg
    '1cdce86ca41ded56afc0387a4471ba793872a21d', // 2026-12-15 for 2026-12-14 59437  northern   Apple Podcasts, AppleCoreMedia, Pocket Casts, ffmpeg, Overcast
    '23691ae77decc154c74a2b952fafdea7112aab95', // 2026-12-15 for 2026-12-14 1257   tele2      Overcast
    '263606b350c96062088976908a2d2d4dc262c7b5', // 2026-12-15 for 2026-12-14 53735  irenca     Apple Podcasts, Overcast, AppleCoreMedia, Pocket Casts, ffmpeg
    '32c15bf85e526561b2a1ce43cbb755d6dbe6ef0f', // 2026-12-15 for 2026-12-14 55990  huaweicloud AMA-Research-stage234/1.0, Chrome
    '4bea47509eccb7f82efdfc67a33717386bf776a4', // 2026-12-15 for 2026-12-14 53735  irenca     AppleCoreMedia, Overcast, Apple Podcasts, ffmpeg, Pocket Casts
    '53d8af387e63a9c4365c4ee937aa6ad160e2684c', // 2026-12-15 for 2026-12-14 59437  northern   Apple Podcasts, Pocket Casts, AppleCoreMedia, ffmpeg, Overcast
    '55ef3b6846155bec1132e916c9dacb3f306bd135', // 2026-12-15 for 2026-12-14 59437  northern   AppleCoreMedia, Overcast, Pocket Casts, ffmpeg, Apple Podcasts
    '61ee6419672a9d5cbbbe35e71d51ff4c23ce3f94', // 2026-12-15 for 2026-12-14 59437  northern   Pocket Casts, Overcast, AppleCoreMedia, Apple Podcasts, ffmpeg
    '6336ed3c381e22c9fc90774ee97b098735b84bbf', // 2026-12-15 for 2026-12-14 59437  northern   ffmpeg, Apple Podcasts, Overcast, Pocket Casts, AppleCoreMedia
    '63bb5c2614e7ebcd3ad79b1a4dd26a0620dd417a', // 2026-12-15 for 2026-12-14 53735  irenca     Apple Podcasts, AppleCoreMedia, Overcast, ffmpeg, Pocket Casts
    '675ea6431ac254b41d9192a34614a6b73d625cd7', // 2026-12-15 for 2026-12-14 53735  irenca     Apple Podcasts, ffmpeg, AppleCoreMedia, Overcast, Pocket Casts
    '6fb656c16462a4b540f4da3a650f8b2f207d4b53', // 2026-12-15 for 2026-12-14 53735  irenca     Pocket Casts, AppleCoreMedia, Overcast, ffmpeg, Apple Podcasts
    '7fc5b28c28861d18e947d34d4072878ad7b7feb7', // 2026-12-15 for 2026-12-14 59437  northern   ffmpeg, Overcast, Apple Podcasts, AppleCoreMedia, Pocket Casts
    '8a4b15d781931302c32e56fecd52001ca5a764ba', // 2026-12-15 for 2026-12-14 59437  northern   Overcast, AppleCoreMedia, ffmpeg, Apple Podcasts, Pocket Casts
    '995629c3de39469f1c04040ac30ba008da2de92d', // 2026-12-15 for 2026-12-14 59437  northern   Apple Podcasts, ffmpeg, Overcast, Pocket Casts, AppleCoreMedia
    '9ad6a48ed508d6863579dc7c30141f567838a745', // 2026-12-15 for 2026-12-14 59437  northern   Apple Podcasts, Pocket Casts, ffmpeg, AppleCoreMedia, Overcast
    '9b40e3318f1c372810177925e6e4305b5905058e', // 2026-12-15 for 2026-12-14 53735  irenca     ffmpeg, AppleCoreMedia, Apple Podcasts, Pocket Casts, Overcast
    '9d2688871e1de5e581cd1ec382badc346ba8ae84', // 2026-12-15 for 2026-12-14 59437  northern   Apple Podcasts, AppleCoreMedia, Pocket Casts, Overcast, ffmpeg
    '9ea563cdb86a857c01a7c19506a8ca701c9522ff', // 2026-12-15 for 2026-12-14 7922   comcast    Overcast
    'a713d4d88ce04a60c9df09a2cf2cfdb231df5834', // 2026-12-15 for 2026-12-14 59437  northern   Pocket Casts, AppleCoreMedia, Apple Podcasts, ffmpeg, Overcast
    'aee935a99a56237e0a8db089f6eb32ad4c3b67d1', // 2026-12-15 for 2026-12-14 7922   comcast    Overcast
    'b407cab66e30815ea4c886d21ec4ec0a3257cbbc', // 2026-12-15 for 2026-12-14 3352   telefonica Overcast
    'bafd3fe987d0479c3ee907ae772f5933eddfb016', // 2026-12-15 for 2026-12-14 53735  irenca     Overcast, AppleCoreMedia, ffmpeg, Apple Podcasts, Pocket Casts
    'bc0c0b1d8521ff294515f94c73ba4c3075785fa1', // 2026-12-15 for 2026-12-14 59437  northern   Overcast, Apple Podcasts, AppleCoreMedia, Pocket Casts, ffmpeg
    'bf67a3182f541dc6be7931a8d7bb4b3bc34ba0fa', // 2026-12-15 for 2026-12-14 53735  irenca     AppleCoreMedia, Overcast, ffmpeg, Pocket Casts, Apple Podcasts
    'bfa301838f2506742621fb0c1a463b6bc3637300', // 2026-12-15 for 2026-12-14 3352   telefonica PrestoCast, AppleCoreMedia
    'c095f8eb2a32b7124f46f9921def9bd964088c9a', // 2026-12-15 for 2026-12-14 53735  irenca     ffmpeg, AppleCoreMedia, Overcast, Pocket Casts, Apple Podcasts
    'cd0a4bca6f7ef8fe64c2ffd32e48eb83f7ba94ef', // 2026-12-15 for 2026-12-14 53735  irenca     ffmpeg, Overcast, Pocket Casts, AppleCoreMedia, Apple Podcasts
    'd4b9ec510e26425e640e8b4e3adeb4dc121de341', // 2026-12-15 for 2026-12-14 53735  irenca     Pocket Casts, Overcast, Apple Podcasts, ffmpeg, AppleCoreMedia
    'd6950704239837ecc7dfbacbdc46351cae403c67', // 2026-12-15 for 2026-12-14 59437  northern   ffmpeg, Apple Podcasts, AppleCoreMedia, Overcast, Pocket Casts
    'd7469631d36d746b5ca7a68c3cb0bdb5f0bdbc46', // 2026-12-15 for 2026-12-14 26253  southcen   Overcast
    'dca9da3f4aaaf1e94227dea6fbdd97b9c8c0de46', // 2026-12-15 for 2026-12-14 19413  roanoke    Overcast
    'e63cda5e35c55640126858f2418f3345243cbc1e', // 2026-12-15 for 2026-12-14 6128   cablevision Chrome
    'f1e99c0cd7a2401811cf20307907c6b9b331c7db', // 2026-12-15 for 2026-12-14 812    rogers     Overcast
    '0b98209a2ecfb6d8d774c5db63e01b926eedb183', // 2026-12-16 for 2026-12-15 20634  telecom    Chrome
    '57ad170d6441990a2f9a16beaa15f2be222742fc', // 2026-12-16 for 2026-12-15 852    telus      Overcast
    '599492fbbe41f38d780487d4ad3cfa586bca20ca', // 2026-12-16 for 2026-12-15 8075   microsoft  MyApp/1.0
    '5e00f89de6382ce3e75a41e3acef2acb420005ec', // 2026-12-16 for 2026-12-15 53735  irenca     AppleCoreMedia, ffmpeg, Pocket Casts, Overcast, Apple Podcasts
    '6ca19c5670f92288ac8592206705c9856cda72bf', // 2026-12-16 for 2026-12-15 137    consortium Chrome
    '712ef570230b0b689c1428e23cb84a50b6ba5c7a', // 2026-12-16 for 2026-12-15 12119  itv3       Overcast
    '85eb020ef8e3564af50789f680b4128b315da673', // 2026-12-16 for 2026-12-15 53735  irenca     ffmpeg, Pocket Casts, AppleCoreMedia, Overcast, Apple Podcasts
    '9ffc99ebcefa2337d906886cc17ef04fe6856199', // 2026-12-16 for 2026-12-15 140641 yotta      ffmpeg, Apple Podcasts, AppleCoreMedia, Pocket Casts, Overcast
    'b24de2fb050b830ccd96cc6147a356f104b733f1', // 2026-12-16 for 2026-12-15 11776  breezeline MyApp/1.0
    'b74f78679b9b3d828e411b3c6459e32ec6dca679', // 2026-12-16 for 2026-12-15 680    verein     PodcastClient/1.0
    'c3fb303878d66e578197ae771ddf645c54dd6710', // 2026-12-16 for 2026-12-15 396982 google     AppleCoreMedia
    'e03e452112afb77a215b4489b3bc61a5ec16ccce', // 2026-12-16 for 2026-12-15 1257   tele2      Overcast
    'f52e86171b8b48f5283f70dbdae7540ee328dd85', // 2026-12-16 for 2026-12-15 680    verein     PodcastClient/1.0
    'fc29499d0bd6f32e74d708f9e6baf467b650ab96', // 2026-12-16 for 2026-12-15 10796  charter    Overcast
    '15e78d8c6bea0eec3fc41b7638b0107ff2b1efca', // 2026-12-17 for 2026-12-16 1257   tele2      Overcast
    '348ae3769d4b3bc4dbaf62e77d6a7615bc49d17c', // 2026-12-17 for 2026-12-16 7922   comcast    Overcast
    '7bc6a881c9a4a80cbce0c6455faa88a0eb60555f', // 2026-12-17 for 2026-12-16 16276  ovh        PodcastFeedReader/1.0
    '94092d397bfdafb5bcb31d2e8aebf44ce8870ba3', // 2026-12-17 for 2026-12-16 16276  ovh        PodcastFeedReader/1.0
    'ae556f168b1a2e4367a2f498036d7b2a280abfce', // 2026-12-17 for 2026-12-16 7018   att        Mozilla/5.0 (podcast-sync), curl
    'edd06dc4c59b3cc3cd63bba5b4ca953e53d74f11', // 2026-12-17 for 2026-12-16 16276  ovh        PodcastFeedReader/1.0
    'f81be08237e20085e889a5c7dfcabecbdd2c71ec', // 2026-12-17 for 2026-12-16 852    telus      Overcast
    '092ebf52c907c89dcfc0cf00032364ae9374bada', // 2026-12-18 for 2026-12-17 1257   tele2      Overcast
    '14ddfa999ad89aa3f68ad9fe100f4514c850a2e1', // 2026-12-18 for 2026-12-17 7922   comcast    Overcast
    '612c85cc88e05ee553b97fd95de3b4c073cb0ab2', // 2026-12-18 for 2026-12-17 7922   comcast    Overcast
    'd2e3c316009d6e4c4582aa31d4529a90d334e2d0', // 2026-12-18 for 2026-12-17 1257   tele2      Overcast
    'ea3a7adf237298f9ae1ba224595a7bcfd726dd02', // 2026-12-19 for 2026-12-18 7922   comcast    Overcast
    '2ad75b9168e7b396594189e4f834183f4839ad16', // 2026-12-20 for 2026-12-19 9829   bharat     Chrome
    '30e41f3ac78b87b795bd4bc2fc1d2f4578bb4f41', // 2026-12-20 for 2026-12-19 53735  irenca     Overcast, AppleCoreMedia, ffmpeg, Apple Podcasts, Pocket Casts
    '317689abb4e122b0213d1f2c5b7698c317e60512', // 2026-12-20 for 2026-12-19 53735  irenca     AppleCoreMedia, ffmpeg, Apple Podcasts, Pocket Casts, Overcast
    '9713b035f248cabd4725c4842d278a8ba958883e', // 2026-12-20 for 2026-12-19 53735  irenca     Overcast, AppleCoreMedia, Apple Podcasts, ffmpeg, Pocket Casts
    '0cfac34010822ffe5916c4b98542b61aa70edab4', // 2026-12-21 for 2026-12-20 133612 vodafone   MovieNight/1.9 (home podcast reader)
    '1a8b5fa866cb4d08b887edcd08d7ce50cadfca01', // 2026-12-21 for 2026-12-20 24940  hetzner    Podcastly
    '2122604197cb05a64f535aa158f6bb7893a166b4', // 2026-12-21 for 2026-12-20 1257   tele2      Overcast
    '5ee65ca36b0f99c00caef49e2cf14d80d0421574', // 2026-12-21 for 2026-12-20 8075   microsoft  Pocket Casts, Overcast, AppleCoreMedia, Apple Podcasts, ffmpeg
    'ac665b2332f8c15ce27f071bfabc99cc7ca89ea1', // 2026-12-21 for 2026-12-20 16019  vodafone   Mozilla/5.0 InstCastMusic/1.0
    'c9643a50c189bdb311c27ecf87600a69238dabe4', // 2026-12-21 for 2026-12-20 1257   tele2      Overcast
    'f420ed69fb481096348c8238930c2eeb645e4970', // 2026-12-21 for 2026-12-20 1257   tele2      Overcast
    '83090b904905566bc586cf4600ca0b83dae2faf6', // 2026-12-22 for 2026-12-21 1257   tele2      Overcast
    'd097c1caabd3595b7b74e09f960efc9b94b79b79', // 2026-12-22 for 2026-12-21 19165  webpass    Chrome
    'd7acddb30ae9604d79c3c089865b2e7c133fd233', // 2026-12-22 for 2026-12-21 16591  gfiber     Podcastistan archive intake/1.0
    '4edbdbd64b7e889eb0a7641a5a2d589a71f0ed90', // 2026-12-23 for 2026-12-22 3352   telefonica Podcast Republic, Pocket Casts
    '800a3b970b0106caeac79d72b055cd149e195257', // 2026-12-23 for 2026-12-22 8075   microsoft  DuplexChatAudio/1.0
    '96ba4929b8812dbd1d833e47c1c3b561759cc742', // 2026-12-23 for 2026-12-22 1257   tele2      Overcast
    '08c151c0b595492e25120af4e0da250575a8bd45', // 2026-12-24 for 2026-12-23 53735  irenca     Apple Podcasts, ffmpeg, Overcast, AppleCoreMedia, Pocket Casts
    '3370520b65f271df4b1a76ff883d1e1720967b56', // 2026-12-24 for 2026-12-23 53735  irenca     AppleCoreMedia, Apple Podcasts, Pocket Casts, ffmpeg, Overcast
    '5f564e66a3d4e646bb17e9aec82b8911ab86df1f', // 2026-12-24 for 2026-12-23 53735  irenca     Apple Podcasts, ffmpeg, Pocket Casts, AppleCoreMedia, Overcast
    '645f071ac67e813ca66a0c97fc51a3aaed2fe300', // 2026-12-24 for 2026-12-23 53735  irenca     Pocket Casts, ffmpeg, AppleCoreMedia, Overcast, Apple Podcasts
    '6dd586271941877c0a69a8c23fda5853115eed65', // 2026-12-24 for 2026-12-23 53735  irenca     Pocket Casts, ffmpeg, Overcast, Apple Podcasts, AppleCoreMedia
    '7720b35f17856a5c846d24a4bbaedd70b079f4aa', // 2026-12-24 for 2026-12-23 1257   tele2      Overcast
    '91e326386737249085935b2bcdda3ab9dfd117af', // 2026-12-24 for 2026-12-23 53735  irenca     Overcast, Pocket Casts, Apple Podcasts, AppleCoreMedia, ffmpeg
    '92bd515eb43f1b38e3dbf85bd653b5a622decdd0', // 2026-12-24 for 2026-12-23 53735  irenca     Overcast, ffmpeg, Pocket Casts, Apple Podcasts, AppleCoreMedia
    'bac23c845cf614afa013d506837d09f122db411d', // 2026-12-24 for 2026-12-23 53735  irenca     Overcast, AppleCoreMedia, Pocket Casts, ffmpeg, Apple Podcasts
    'c02581149c2fdd704c77cafc9b50415781961c2f', // 2026-12-24 for 2026-12-23 7922   comcast    Chrome
    'd810a81853ee368acb9c35c56885bc86414648df', // 2026-12-24 for 2026-12-23 53735  irenca     Pocket Casts, Apple Podcasts, Overcast, ffmpeg, AppleCoreMedia
    'e5c7c61ba95176a4028c5f80548ccb0cc73d3f82', // 2026-12-24 for 2026-12-23 53735  irenca     AppleCoreMedia, ffmpeg, Pocket Casts, Apple Podcasts, Overcast
    'f591b1b70575a7f569c6acfa21dad6c21a9f518c', // 2026-12-24 for 2026-12-23 53735  irenca     Pocket Casts, Overcast, AppleCoreMedia, ffmpeg, Apple Podcasts, Chrome
    'ffba5191c5f7c8585ef49387c885532a05cfff6b', // 2026-12-24 for 2026-12-23 1257   tele2      Overcast
    '1adf661512da057bdb51977c6e6ec430aed2810c', // 2026-12-25 for 2026-12-24 53735  irenca     ffmpeg, Overcast, Pocket Casts, Apple Podcasts, AppleCoreMedia
    '1e318e493d571f2ecc12ad89beeb99c6c93635c3', // 2026-12-25 for 2026-12-24 1257   tele2      Overcast
    'ff6f0e4c2376ba8a63302a81b59a52370a3e4d05', // 2026-12-25 for 2026-12-24 53735  irenca     Apple Podcasts, Overcast, ffmpeg, Pocket Casts, AppleCoreMedia
    '2ca3d4e11f3bee60adf12ae60b3884359c3dd999', // 2026-12-26 for 2026-12-25 53735  irenca     Pocket Casts, Overcast, ffmpeg, Apple Podcasts, AppleCoreMedia
    '789422f2140179a9b2563577808b8441c8de1844', // 2026-12-26 for 2026-12-25 53735  irenca     Pocket Casts, AppleCoreMedia, ffmpeg, Overcast, Apple Podcasts
    '8d121f1753cbcc0548f049cc5ce5b522a414f438', // 2026-12-26 for 2026-12-25 53735  irenca     ffmpeg, AppleCoreMedia, Overcast, Pocket Casts, Apple Podcasts
    '91ae05a1afbe790ee5e11d7f706e96590c8db329', // 2026-12-26 for 2026-12-25 54665  northga    Overcast
    'c6562cf60c16001aef03a2d37d8bc9b7bcb188b4', // 2026-12-26 for 2026-12-25 1257   tele2      Overcast
    'ec346fe2e9d0028d151e190c8a6eb6963057c7bf', // 2026-12-26 for 2026-12-25 53735  irenca     Pocket Casts, AppleCoreMedia, Apple Podcasts, Overcast, ffmpeg, Chrome
    'f331f92829babfdf5c70dd986f15f4c8b8ee41eb', // 2026-12-26 for 2026-12-25 216456 dcent      Firefox, Safari, Chrome, curl
    '07fbf7af03aa2934533a23a6a0a59f271ee4af27', // 2026-12-27 for 2026-12-26 56478  hyperoptic Chrome
    '2416dca27d3f412dc8399c34484c5220b50e076e', // 2026-12-27 for 2026-12-26 13335  cloudflare Chrome, Firefox, Safari
    '38a989d193aab1e343661536064eda08a165f42d', // 2026-12-27 for 2026-12-26 396982 google     Podcast Addict
    '4a95556c76b5311f0a919d5b25cb8a0b665eccc6', // 2026-12-27 for 2026-12-26 63179  twitter    podcast-audio-reader/0.1 (research; downloads each public podcast episode once)
    '699c9e860280c5adc279afe5b5f0b457a8af7e83', // 2026-12-27 for 2026-12-26 13335  cloudflare Chrome, Firefox, Safari
    'a5c575e8a251ea746d571a1ab5c43a76ff2d3bac', // 2026-12-27 for 2026-12-26 1257   tele2      Overcast
    'a6954ade84d89e83624d57db0ccefa765683a008', // 2026-12-27 for 2026-12-26 18209  atria      InfobayPodcastIndexPipeline/1.0 (research; contact: Infobay AI Labs)
    'bc2b7b084cfa9155b743013600256ce479628f1a', // 2026-12-27 for 2026-12-26 63179  twitter    podcast-audio-reader/0.1 (research; downloads each public podcast episode once)
    'e7a9a06799fb2568fb2ffdbcead6febe51a72fad', // 2026-12-27 for 2026-12-26 37963  alibaba    Chrome
    '26940457c88b9134ebecf96a13a434bb0b7b0270', // 2026-12-28 for 2026-12-27 1257   tele2      Overcast
    '6197df3de0bf75c86ccc3f985fedf32867b23f64', // 2026-12-29 for 2026-12-28 209    centurylink Chrome
    '7cdebf4b4e22fa8dffc753aaa969b8dacd71224d', // 2026-12-29 for 2026-12-28 1257   tele2      Overcast
    '8cd30d4ebafb5112a2ed0e4548c9a3ba83619b42', // 2026-12-29 for 2026-12-28 197876 icmnet     iVoox
    'e4168a3bf0574f51d19de27d18c2bd85f20857ac', // 2026-12-29 for 2026-12-28 13037  zen        ValueverseRadio/0.1 (+https://valueverseradio.uk), Chrome, CityRadioV4VPicker/0.1
    'ca64a88f5562b1e9f267ee310759d02eaae61d47', // 2026-12-30 for 2026-12-29 1257   tele2      Overcast
    'cb4e6c877d2bd0e1b66de40e5e84c14cf898a85e', // 2026-12-30 for 2026-12-29 14593  spacex     Overcast
    'cfd7e0619b0c60d2e7ad1532e5384983d9a8fe4d', // 2026-12-30 for 2026-12-29 7552   viettel    Chrome
    'f6e2681e63488a93dfdf120864b2c8815533b9da', // 2026-12-30 for 2026-12-29 16276  ovh        Chrome
    '353b50814cee4aad1bf14f4ec10984c6fdbf82e0', // 2026-12-31 for 2026-12-30 1257   tele2      Overcast
    '438e7628bb59f5286993cadd9ab3e48423636a11', // 2026-12-31 for 2026-12-30 400238 pieg       Chrome
    '5fe96bceb640026bde53ea908f53da8a982d35d6', // 2026-12-31 for 2026-12-30 14593  spacex     Overcast
    '9cadcaf012fd1047a160e8a4a615b24ff58d5297', // 2026-12-31 for 2026-12-30 56478  hyperoptic Chrome
    'db170174456681900d3c79e681b4fdf6c28acfc6', // 2026-12-31 for 2026-12-30 1257   tele2      Overcast
    '7b0bb9ce7923f64ddcedd08c34028ba358c0de72', // 2027-01-01 for 2026-12-31 1257   tele2      Overcast
]);
