import rawDataset from './puls_metanolu_data.json'

export interface YoutubeVideo {
  id: string
  title: string
  channel: string
  views: number
  duration_s: number
  format: string
  category: string
}

export interface ScoredYoutubeVideo extends YoutubeVideo {
  hermeticityScore: number
  hermeticityReasons: string[]
  isSemanticAnomaly: boolean
}

export interface FormatBenchmark {
  formatKey: string
  shortName: string
  durationLabel: string
  count: number
  totalViews: number
  avgViews: number
  medianViews: number
  supplySharePct: number
  viewsSharePct: number
  efficiencyIndex: number
  tone: 'green' | 'cyan' | 'amber' | 'red'
  whatToPublish: string
  namingTip: string
  exampleBadTitle: string
  exampleGoodTitle: string
  brandFit: string
  topVideos: ScoredYoutubeVideo[]
}

export interface CategoryGapAudit {
  categoryKey: string
  polishName: string
  videoCount: number
  totalViews: number
  avgViews: number
  hermeticityAvg: number
  plainSummary: string
}

export interface WeirdSearchFinding {
  id: string
  headline: string
  subtext: string
  statText: string
}

const videos: YoutubeVideo[] = rawDataset.youtube_supply

function computeMedian(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : Math.round((sorted[mid - 1] + sorted[mid]) / 2)
}

export function scoreVideoHermeticity(video: YoutubeVideo): ScoredYoutubeVideo {
  const t = video.title
  const reasons: string[] = []
  let score = 22
  let isSemanticAnomaly = false

  if (/Heroes 3|Blast Furnace|Pig Iron|KOENIGSEGG|MOTO GUZZI|DIESLA/i.test(t)) {
    isSemanticAnomaly = true
    score = 94
    reasons.push('Przypadkowy film spoza żużla (gry lub hutnictwo), który przejął ruch w wyszukiwarce.')
  }

  if (/#[A-Z]{5,7}/.test(t)) {
    score += 34
    reasons.push('Skrót meczu typu #GORLES lub #LUBTOR — niezrozumiały poza stadionem.')
  }

  if (
    /(?:^|[\s(])(DPŚ|SEC|IMP|SGP|GKM|METALKAS|SWC|FIM Speedway World Cup|1\.\s*kol\.|kol\.)(?=[\s).,!?:;-]|$)/i.test(
      t
    )
  ) {
    score += 54
    reasons.push('Suche skróty (DPŚ, SEC, SGP, IMP), które nic nie mówią nowym widzom.')
  }

  if (
    /Speedway\.\s*Żużel\.\s*Vlog:|Motocykl żużlowy:\s*(Gaźnik|Błotnik|Sprzęgło|Łańcuchy)/i.test(
      t
    )
  ) {
    score += 38
    reasons.push('Tytuł jak z instrukcji warsztatowej zamiast ciekawej historii.')
  }

  if (/SKRÓT MECZU:\s*[A-ZŚĆŹŻŁÓĘĄŃ0-9\s–-]{22,}/.test(t)) {
    score += 28
    reasons.push('Same nazwy sponsorów pisane wielkimi literami — zero emocji w tytule.')
  }

  if (
    /KANCLERZA|DECYZJE LICENCYJNE|KOLEGIUM ŻUŻLOWE|Kasa za wychowanków|W Metalkasie na styku|Nie dla idiotów/i.test(
      t
    )
  ) {
    score += 42
    reasons.push('Wewnętrzne spory i nazwiska działaczy znane tylko garstce kibiców.')
  }

  if (
    /Ile kosztuje|Jak działa|o co w tym chodzi|Czym różni się|NAJLEPSZY BIEG|cudotwórca|Poradnik dla początkujących/i.test(
      t
    )
  ) {
    score = Math.max(14, score - 22)
  }

  const clamped = Math.min(98, Math.max(12, score))
  if (reasons.length === 0) {
    reasons.push(
      clamped < 42
        ? 'Prosty, chwytliwy tytuł zrozumiały dla każdego.'
        : 'Tytuł skierowany głównie do stałych kibiców.'
    )
  }

  return {
    ...video,
    hermeticityScore: clamped,
    hermeticityReasons: reasons,
    isSemanticAnomaly,
  }
}

export const SCORED_YOUTUBE_VIDEOS: ScoredYoutubeVideo[] = videos.map(scoreVideoHermeticity)

const totalViewsAll = videos.reduce((acc, v) => acc + v.views, 0)
const totalVideosAll = videos.length

const googleMetro = rawDataset.intents_by_segment.bariera_wejscia_metropolie.google
const ytMetro = rawDataset.intents_by_segment.bariera_wejscia_metropolie.youtube
const googleLive = rawDataset.intents_by_segment.okna_traktora_mecz_live.google
const ytLive = rawDataset.intents_by_segment.okna_traktora_mecz_live.youtube
const googleWorkshop = rawDataset.intents_by_segment.warsztat_dni_bezmeczowe.google
const ytWorkshop = rawDataset.intents_by_segment.warsztat_dni_bezmeczowe.youtube
const googleStars = rawDataset.intents_by_segment.gwiazdy_i_kluby.google
const ytStars = rawDataset.intents_by_segment.gwiazdy_i_kluby.youtube

export const EXECUTIVE_SUMMARY_METRICS = {
  uniqueGoogleIntents: rawDataset.summary.unique_google_intents, // 259
  uniqueYoutubeIntents: rawDataset.summary.unique_youtube_intents, // 158
  totalMappedIntents:
    rawDataset.summary.unique_google_intents + rawDataset.summary.unique_youtube_intents, // 417
  analyzedVideosCount: rawDataset.summary.analyzed_youtube_videos, // 94
  totalAnalyzedViews: totalViewsAll, // 4 947 294
  overallHermeticityIndex: 78,
  metroEntryIntentsTotal: googleMetro.length + ytMetro.length, // 74
  metroWarsawIntentsCount:
    googleMetro.filter((q) => /narodowy|warszawa/i.test(q)).length +
    ytMetro.filter((q) => /narodowy|warszawa/i.test(q)).length, // 24
  eventNarodowyAvgViews: Math.round(
    videos
      .filter((v) => v.category === 'event_narodowy')
      .reduce((s, v) => s + v.views, 0) /
      videos.filter((v) => v.category === 'event_narodowy').length
  ), // 9 515
  liveTractorIntentsTotal: googleLive.length + ytLive.length, // 93
  workshopSupplyRatio: Number((googleWorkshop.length / ytWorkshop.length).toFixed(1)), // 6.8
  starsAndClubsIntentsTotal: googleStars.length + ytStars.length, // 211
  shortsVsMagazynMultiplier: Number(
    (
      rawDataset.summary.format_performance['Shorts (<70s)'].avg_views /
      rawDataset.summary.format_performance['Magazyn / Podcast (20+ min)'].avg_views
    ).toFixed(1)
  ), // 17.1
  explainerVsMagazynLiftPct: Math.round(
    ((rawDataset.summary.format_performance['Kulisy / Explainer (6-20 min)'].avg_views -
      rawDataset.summary.format_performance['Magazyn / Podcast (20+ min)'].avg_views) /
      rawDataset.summary.format_performance['Magazyn / Podcast (20+ min)'].avg_views) *
      100
  ), // 83
}

function buildFormatEntry(
  formatKey: keyof typeof rawDataset.summary.format_performance,
  meta: Omit<
    FormatBenchmark,
    | 'formatKey'
    | 'count'
    | 'totalViews'
    | 'avgViews'
    | 'medianViews'
    | 'supplySharePct'
    | 'viewsSharePct'
    | 'efficiencyIndex'
    | 'topVideos'
  >
): FormatBenchmark {
  const perf = rawDataset.summary.format_performance[formatKey]
  const matching = SCORED_YOUTUBE_VIDEOS.filter((v) => v.format === formatKey)
  const sortedDesc = [...matching].sort((a, b) => b.views - a.views)
  const supplySharePct = Number(((perf.count / totalVideosAll) * 100).toFixed(1))
  const viewsSharePct = Number(((perf.total_views / totalViewsAll) * 100).toFixed(1))

  return {
    formatKey,
    count: perf.count,
    totalViews: perf.total_views,
    avgViews: perf.avg_views,
    medianViews: computeMedian(matching.map((m) => m.views)),
    supplySharePct,
    viewsSharePct,
    efficiencyIndex: Number((viewsSharePct / supplySharePct).toFixed(2)),
    topVideos: sortedDesc.slice(0, 3),
    ...meta,
  }
}

export const FORMAT_BENCHMARKS: FormatBenchmark[] = [
  buildFormatEntry('Shorts (<70s)', {
    shortName: 'Shorts (<70 s)',
    durationLabel: 'do 60 sekund',
    tone: 'green',
    whatToPublish:
      'Krótkie strzały z parku maszyn: brak hamulców, 2,5 sekundy do setki, zapach metanolu i 30-sekundowe wrzutki w trakcie równania toru.',
    namingTip:
      'Zacznij od konkretu, który zatrzymuje kciuk na ekranie — bez skrótów typu DPŚ czy SGP.',
    exampleBadTitle: 'DPŚ 2026 na PGE Narodowym (2 896 wyśw.)',
    exampleGoodTitle: '55 000 ludzi w Warszawie i ZERO hamulców przy 120 km/h',
    brandFit: 'Telekomy 5G, aplikacje płatnicze, napoje energetyczne i bezalkoholowe',
  }),
  buildFormatEntry('Kulisy / Explainer (6-20 min)', {
    shortName: 'Kulisy i Explainery (6–20 min)',
    durationLabel: '6–20 minut',
    tone: 'cyan',
    whatToPublish:
      'Reportaże z boksów z podsłuchem mechaników, wycena silnika za 42 tys. zł i skróty meczowe opowiedziane przez pojedynek dwóch liderów.',
    namingTip:
      'Postaw w tytule kwotę, ryzyko albo tajemnicę warsztatu — tak jak robią to kanały wokół Formuły 1.',
    exampleBadTitle: 'Speedway. Żużel. Vlog: Motocykl żużlowy: Łańcuchy i motoplat (7 440 wyśw.)',
    exampleGoodTitle: 'Silnik za 42 000 zł żyje tylko 3 godziny. Wchodzimy do warsztatu mistrza',
    brandFit: 'Paliwa, oleje silnikowe, motoryzacja, bankowość i ubezpieczenia',
  }),
  buildFormatEntry('Skrót / Klip (1-6 min)', {
    shortName: 'Skróty i Klipy (1–6 min)',
    durationLabel: '1–6 minut',
    tone: 'amber',
    whatToPublish:
      'Najlepsze biegi z kamery na kasku, spięcia w parku maszyn i 3-minutowe wyjaśnienia zasad przed dużymi turniejami.',
    namingTip:
      'Pisz o emocji i nazwisku gwiazdy. Wyrzuć z tytułów szyfry #GORLUB i biurowe przedrostki.',
    exampleBadTitle: 'Speedway. Żużel. Vlog: Motocykl żużlowy: Błotnik i siodełko (2 579 wyśw.)',
    exampleGoodTitle: 'Ile kosztuje MOTOCYKL ŻUŻLOWY? (59 103 wyśw.) / FURIA W PARKU MASZYN (72 888 wyśw.)',
    brandFit: 'Narzędzia warsztatowe, zakłady sportowe, sklepy internetowe',
  }),
  buildFormatEntry('Magazyn / Podcast (20+ min)', {
    shortName: 'Magazyny i Podcasty (20+ min)',
    durationLabel: 'powyżej 20 minut',
    tone: 'red',
    whatToPublish:
      'Zamiast dwugodzinnych rozmów przy stole o regulaminie — jedna mocna, dobrze zmontowana rozmowa tygodniowo z zawodnikiem lub tunerem.',
    namingTip:
      'Ludzka historia z trasy, presja wyniku i kulisy kontraktu — bez słów „Kolegium” czy „Kanclerz”.',
    exampleBadTitle: 'BUCZKOWSKI DOSTAŁ CIOS OD KANCLERZA | Magazyn (0 wyśw.)',
    exampleGoodTitle: '300 dni w busie i centymetry od bandy. Prawdziwa cena jazdy w Polsce',
    brandFit: 'Logistyka, floty samochodowe, sprzęt sportowy',
  }),
]

function buildCategoryAudit(
  categoryKey: string,
  polishName: string,
  plainSummary: string
): CategoryGapAudit {
  const vids = SCORED_YOUTUBE_VIDEOS.filter((v) => v.category === categoryKey)
  const totalViews = vids.reduce((s, v) => s + v.views, 0)
  const avgViews = vids.length ? Math.round(totalViews / vids.length) : 0
  const hermeticityAvg = vids.length
    ? Math.round(vids.reduce((s, v) => s + v.hermeticityScore, 0) / vids.length)
    : 0

  return {
    categoryKey,
    polishName,
    videoCount: vids.length,
    totalViews,
    avgViews,
    hermeticityAvg,
    plainSummary,
  }
}

export const CATEGORY_GAP_AUDITS: CategoryGapAudit[] = [
  buildCategoryAudit(
    'technika_warsztat',
    'Warsztat, silniki i metanol',
    'Najwięcej wyświetleń w całej bazie (1,73 mln), ale oficjalne filmy o gaźniku czy błotniku robią po 2–5 tys. odtworzeń przez nudne tytuły.'
  ),
  buildCategoryAudit(
    'gwiazdy_zmarzlik',
    'Gwiazdy i Bartosz Zmarzlik',
    'Średnio 130 tys. wyświetleń na film! Nawet zwykłe kółka treningowe Zmarzlika robią prawie 300 tys., a wciąż brakuje filmów o życiu poza torem.'
  ),
  buildCategoryAudit(
    'mecz_i_skroty',
    'Skróty meczowe TV',
    'Solidne 56 tys. wyświetleń średnio, ale identyczne tytuły pełne nazw sponsorów przyciągają tylko tych, którzy już znają wynik.'
  ),
  buildCategoryAudit(
    'edukacja_laicy',
    'Zasady dla początkujących',
    'Ponad połowę ruchu (200 tys. wyświetleń) zgarnął tu gracz o ksywce „Żużel” nagrywający poradniki do gry Heroes 3.'
  ),
  buildCategoryAudit(
    'kulisy_park_maszyn',
    'Park maszyn od kuchni',
    'Krótkie nagranie emocji w boksie (72 tys. wyśw.) wygrywa z długimi podcastami pod szyldem „Park Maszyn” (300–500 wyśw.).'
  ),
  buildCategoryAudit(
    'event_narodowy',
    'PGE Narodowy w Warszawie',
    'Aż 24 hasła o Warszawie w Google, a filmy zbierają średnio tylko 9,5 tys. wyświetleń przez niezrozumiałe tytuły „DPŚ” i „FIM SWC”.'
  ),
  buildCategoryAudit(
    'magazyny_debata',
    'Długie debaty w studiu',
    '12 wielogodzinnych programów (średnio 79 minut każdy) z zerowym ruchem z wyszukiwarki w badanej próbie.'
  ),
]

export const WEIRD_SEARCH_FINDINGS: WeirdSearchFinding[] = [
  {
    id: 'heroes3',
    headline: 'Gra Heroes 3 wygrywa z żużlem na hasło „Żużel”',
    subtext:
      'Kanał gamingowy o nazwie „Żużel” zgarnął 200 716 wyświetleń w wynikach dla początkujących, bo brakuje świeżych filmów tłumaczących zasady czarnego sportu.',
    statText: '200,7 tys. wyśw.',
  },
  {
    id: 'football-clash',
    headline: 'Piłka nożna podbiera wyszukiwania nazw klubów',
    subtext:
      'Wpisując „Motor Lublin”, „Apator Toruń” czy „Polonia Bydgoszcz”, Google i YouTube podpowiadają mecze z Legią Warszawa i piłkarskie skróty.',
    statText: '4 miasta',
  },
  {
    id: 'army-reserve',
    headline: '„Rezerwa w wojsku” zamiast rezerwy taktycznej',
    subtext:
      'W trakcie meczu kibice sprawdzają w telefonie zasady zmian przy stracie 6 punktów, a YouTube z braku krótkiego klipu podpowiada... pobór wojskowy.',
    statText: '13 haseł live',
  },
  {
    id: 'dead-studios',
    headline: '16 godzin rozmów w studiu bez nowych widzów',
    subtext:
      'Dwanaście długich magazynów o licencjach i działaczach nie przebiło się poza wąskie grono najwierniejszych odbiorców.',
    statText: '12 debat',
  },
]
