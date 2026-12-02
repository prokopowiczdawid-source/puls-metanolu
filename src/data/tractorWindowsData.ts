import rawDataset from './puls_metanolu_data.json'

export interface BroadcastTimelineNode {
  id: string
  type: 'heat' | 'tractor_window'
  number: number
  label: string
  minuteStart: number
  minuteEnd: number
  racingSeconds?: number
  seriesLabel: string
  shortContext: string
  tractorWindowId?: number
}

export interface TractorWindowSpec {
  windowNumber: 1 | 2 | 3 | 4
  id: string
  afterHeat: 4 | 7 | 10 | 13
  title: string
  subtitle: string
  broadcastWindow: string
  durationMinutes: number
  tvAttentionDropPct: number
  smartphoneSpikePct: number
  fanPsychology: string
  googleLivePhrases: string[]
  youtubeLivePhrases: string[]
  semanticLeakWarning: string
  microFormat30s: {
    formatName: string
    hookTitle: string
    timeline0to10s: string
    timeline10to22s: string
    timeline22to30s: string
    interactiveCta: string
    idealSponsorVertical: string
    proofFromSupply: string
  }
  conversionMultiplier: number
}

const liveGoogle = rawDataset.intents_by_segment.okna_traktora_mecz_live.google
const liveYoutube = rawDataset.intents_by_segment.okna_traktora_mecz_live.youtube

export const LIVE_SEGMENT_TOTALS = {
  googleCount: liveGoogle.length, // 54
  youtubeCount: liveYoutube.length, // 39
  totalLiveIntents: liveGoogle.length + liveYoutube.length, // 93
  allGooglePhrases: liveGoogle,
  allYoutubePhrases: liveYoutube,
}

export const BROADCAST_120MIN_TIMELINE: BroadcastTimelineNode[] = [
  {
    id: 'heat-1',
    type: 'heat',
    number: 1,
    label: 'Bieg 1',
    minuteStart: 4,
    minuteEnd: 5,
    racingSeconds: 61,
    seriesLabel: 'I Seria Startowa',
    shortContext: 'Otwarcie meczu — weryfikacja prędkości spod taśmy',
  },
  {
    id: 'heat-2',
    type: 'heat',
    number: 2,
    label: 'Bieg 2 (Juniorzy)',
    minuteStart: 10,
    minuteEnd: 11,
    racingSeconds: 62,
    seriesLabel: 'I Seria Startowa',
    shortContext: 'Bieg młodzieżowy U-21 — częste błędy na pierwszym łuku',
  },
  {
    id: 'heat-3',
    type: 'heat',
    number: 3,
    label: 'Bieg 3',
    minuteStart: 16,
    minuteEnd: 17,
    racingSeconds: 59,
    seriesLabel: 'I Seria Startowa',
    shortContext: 'Pierwsze starcie liderów obu zespołów',
  },
  {
    id: 'heat-4',
    type: 'heat',
    number: 4,
    label: 'Bieg 4',
    minuteStart: 22,
    minuteEnd: 23,
    racingSeconds: 60,
    seriesLabel: 'I Seria Startowa',
    shortContext: 'Zamknięcie I serii — pierwsze wnioski o geometrii toru',
  },
  {
    id: 'tractor-1',
    type: 'tractor_window',
    number: 1,
    tractorWindowId: 1,
    label: 'OKNO TRAKTORA #1',
    minuteStart: 24,
    minuteEnd: 33,
    seriesLabel: 'Równanie Toru po 4. biegu',
    shortContext: 'Pierwsza ucieczka z TV na smartfon: tabela, terminarz i układ sił',
  },
  {
    id: 'heat-5',
    type: 'heat',
    number: 5,
    label: 'Bieg 5',
    minuteStart: 34,
    minuteEnd: 35,
    racingSeconds: 60,
    seriesLabel: 'II Seria Startowa',
    shortContext: 'Korekta przełożeń po pierwszym równaniu nawierzchni',
  },
  {
    id: 'heat-6',
    type: 'heat',
    number: 6,
    label: 'Bieg 6',
    minuteStart: 40,
    minuteEnd: 41,
    racingSeconds: 60,
    seriesLabel: 'II Seria Startowa',
    shortContext: 'Lider gospodarzy kontra para gości',
  },
  {
    id: 'heat-7',
    type: 'heat',
    number: 7,
    label: 'Bieg 7',
    minuteStart: 46,
    minuteEnd: 47,
    racingSeconds: 59,
    seriesLabel: 'II Seria Startowa',
    shortContext: 'Półmetek rundy zasadniczej — zarys przewagi punktowej',
  },
  {
    id: 'tractor-2',
    type: 'tractor_window',
    number: 2,
    tractorWindowId: 2,
    label: 'OKNO TRAKTORA #2',
    minuteStart: 48,
    minuteEnd: 57,
    seriesLabel: 'Równanie Toru po 7. biegu',
    shortContext: 'Próg -6 pkt: wysyp zapytań o Rezerwę Taktyczną i Zastępstwo Zawodnika',
  },
  {
    id: 'heat-8',
    type: 'heat',
    number: 8,
    label: 'Bieg 8',
    minuteStart: 58,
    minuteEnd: 59,
    racingSeconds: 61,
    seriesLabel: 'III Seria Startowa',
    shortContext: 'Wejście pierwszych rezerw taktycznych do gry',
  },
  {
    id: 'heat-9',
    type: 'heat',
    number: 9,
    label: 'Bieg 9',
    minuteStart: 64,
    minuteEnd: 65,
    racingSeconds: 60,
    seriesLabel: 'III Seria Startowa',
    shortContext: 'Odsypana ścieżka pod bandą — wzrost liczby mijanek',
  },
  {
    id: 'heat-10',
    type: 'heat',
    number: 10,
    label: 'Bieg 10',
    minuteStart: 70,
    minuteEnd: 71,
    racingSeconds: 60,
    seriesLabel: 'III Seria Startowa',
    shortContext: 'Kulminacja napięcia przed decydującą czwórką biegów',
  },
  {
    id: 'tractor-3',
    type: 'tractor_window',
    number: 3,
    tractorWindowId: 3,
    label: 'OKNO TRAKTORA #3',
    minuteStart: 72,
    minuteEnd: 82,
    seriesLabel: 'Równanie Toru po 10. biegu',
    shortContext: 'Szczyt emocji: powtórki stykowe, kolizje i gorący park maszyn',
  },
  {
    id: 'heat-11',
    type: 'heat',
    number: 11,
    label: 'Bieg 11',
    minuteStart: 83,
    minuteEnd: 84,
    racingSeconds: 59,
    seriesLabel: 'IV Seria Startowa',
    shortContext: 'Walka o prawo wyboru pól w biegach nominowanych',
  },
  {
    id: 'heat-12',
    type: 'heat',
    number: 12,
    label: 'Bieg 12',
    minuteStart: 89,
    minuteEnd: 90,
    racingSeconds: 61,
    seriesLabel: 'IV Seria Startowa',
    shortContext: 'Ostatni start młodzieżowców — często decyduje o punkcie bonusowym',
  },
  {
    id: 'heat-13',
    type: 'heat',
    number: 13,
    label: 'Bieg 13',
    minuteStart: 96,
    minuteEnd: 97,
    racingSeconds: 58,
    seriesLabel: 'IV Seria Startowa',
    shortContext: 'Bitwa ciężkiej artylerii przed nominowanymi',
  },
  {
    id: 'tractor-4',
    type: 'tractor_window',
    number: 4,
    tractorWindowId: 4,
    label: 'OKNO TRAKTORA #4',
    minuteStart: 98,
    minuteEnd: 108,
    seriesLabel: 'Równanie Toru po 13. biegu',
    shortContext: 'Nominacje do biegów 14–15: kalkulacja tabeli Play-Off i bonusu',
  },
  {
    id: 'heat-14',
    type: 'heat',
    number: 14,
    label: 'Bieg 14 (Nominowany)',
    minuteStart: 109,
    minuteEnd: 110,
    racingSeconds: 60,
    seriesLabel: 'Biegi Nominowane',
    shortContext: 'Przedostatni akord — walka drugich linii o wynik meczu',
  },
  {
    id: 'heat-15',
    type: 'heat',
    number: 15,
    label: 'Bieg 15 (Finał Meczu)',
    minuteStart: 116,
    minuteEnd: 117,
    racingSeconds: 59,
    seriesLabel: 'Biegi Nominowane',
    shortContext: 'Czterech najlepszych zawodników dnia — rozstrzygnięcie widowiska',
  },
]

export const TRACTOR_WINDOWS_SPECS: TractorWindowSpec[] = [
  {
    windowNumber: 1,
    id: 'okno-1',
    afterHeat: 4,
    title: 'Okno Traktora #1: Weryfikacja Układu Sił i Tabeli',
    subtitle: 'Po 4. biegu (24’–33’ transmisji) — pierwsze równanie toru i blok reklamowy TV',
    broadcastWindow: '24:00 – 33:00 min',
    durationMinutes: 9,
    tvAttentionDropPct: 64,
    smartphoneSpikePct: 76,
    fanPsychology:
      'Pierwsze 4 minuty ścigania za nami. Gdy na tor wyjeżdżają ciągniki, widz odblokowuje telefon, żeby sprawdzić sytuację w tabeli PGE Ekstraligi, równoległe mecze oraz rozpiskę tabeli biegowej.',
    googleLivePhrases: liveGoogle.filter((q) =>
      /terminarz|tabela ekstraliga|tabela 2026$|tabela biegowa|na żywo dziś|na żywo - wyniki|transmisje/.test(
        q
      )
    ),
    youtubeLivePhrases: liveYoutube.filter((q) =>
      /na żywo dzisiaj|na żywo transmisja|na żywo toruń|pge ekstraliga live|pge ekstraliga intro/.test(
        q
      )
    ),
    semanticLeakWarning:
      'W YouTube Suggest obok „pge ekstraliga” pojawia się nawet „pge ekstraliga badmintona”, a niezdecydowani widzowie wpisują „żużel na żywo transmisja za darmo”, uciekając poza oficjalny ekosystem.',
    microFormat30s: {
      formatName: '30s Shorts / Push App: „Raport Prędkości I Serii”',
      hookTitle:
        'Kto trafił z przełożeniami w 1. serii? Prędkość ze startu i symulacja tabeli na żywo [30 s]',
      timeline0to10s:
        'Grafika porównawcza czasu reakcji spod taśmy najszybszego i najwolniejszego lidera pierwszych 4 biegów.',
      timeline10to22s:
        'Mapa cieplna owalu: czy niesie krawężnik, czy odsypywana ścieżka pod bandą + wpływ aktualnego wyniku na tabelę.',
      timeline22to30s:
        'Pytanie ankietowe w aplikacji / YouTube: „Kto wygra Bieg 6 po równaniu?” z natychmiastowym bonusem partnera.',
      interactiveCta: 'Głosowanie Live 1-kliknięciem + podgląd interaktywnej tabeli biegowej',
      idealSponsorVertical: 'Telco 5G / Internet Światłowodowy („Najszybszy Start Serii”)',
      proofFromSupply:
        'Krótkie pojedynki liderów („Lambert vs Zmarzlik” / „Treningowe kółka Zmarzlika” – 297 tys. wyśw.) generują wielokrotnie wyższe zaangażowanie niż statyczna plansza TV.',
    },
    conversionMultiplier: 1.0,
  },
  {
    windowNumber: 2,
    id: 'okno-2',
    afterHeat: 7,
    title: 'Okno Traktora #2: Szachy Taktyczne i Próg -6 Punktów',
    subtitle: 'Po 7. biegu (48’–57’ transmisji) — moment uruchomienia Rezerw Taktycznych i ZZ',
    broadcastWindow: '48:00 – 57:00 min',
    durationMinutes: 9,
    tvAttentionDropPct: 69,
    smartphoneSpikePct: 84,
    fanPsychology:
      'Na tablicy wyników pojawia się 6-punktowa strata jednej z drużyn. Komentatorzy mówią o „RT” i „ZZ”. Niedzielni widzowie i goście w strefach VIP masowo wpisują w Google, kiedy wolno zastosować rezerwę taktyczną.',
    googleLivePhrases: liveGoogle.filter((q) =>
      /zastępstwo zawodnika|zastepstwo zawodnika|rezerwa taktyczna|złota rezerwa/.test(q)
    ),
    youtubeLivePhrases: liveYoutube.filter((q) =>
      /rezerwa w wojsku|pge ekstraliga 2026|żużel na żywo stal gorzów|żużel na żywo rybnik/.test(q)
    ),
    semanticLeakWarning:
      'DOWÓD Z AUDYTU WYSZUKIWAREK: W polskim YouTube po wpisaniu „rezerwa...” algorytm zamiast rezerwy taktycznej w żużlu podpowiada „rezerwa w wojsku”, a w Google jest aż 13 osobnych fraz o samym Zastępstwie Zawodnika i Rezerwie Taktycznej!',
    microFormat30s: {
      formatName: '30s Shorts Taktyczny: „Alert -6 Punktów: Ruch Menedżera”',
      hookTitle:
        'Przegrywają 6 punktami! Kogo menedżer może teraz wypuścić z Rezerwy Taktycznej? [Symulacja 30 s]',
      timeline0to10s:
        'Dynamiczna plansza: wynik np. 24:18 otwiera drużynie gości prawo do dodatkowego startu lidera.',
      timeline10to22s:
        'Pokazanie 2 wariantów zmian w Biegach 8–10 oraz kto może pojechać w ramach Zastępstwa Zawodnika (ZZ).',
      timeline22to30s:
        'Wezwanie na smartfonie: „Wybierz wariant taktyczny — zagraj jak menedżer klubu” (integracja sponsora).',
      interactiveCta: 'Symulator decyzji menedżera na smartfonie (gamifikacja 2nd screen)',
      idealSponsorVertical: 'Fintech, Ubezpieczenia („Zastępstwo / Ochrona Lidera”) & Analityka Zakładów',
      proofFromSupply:
        '13 zapytań live o ZZ i RT w Google przy niemal zerowej podaży krótkich wideo taktycznych tworzy natychmiastowy monopol uwagi.',
    },
    conversionMultiplier: 1.18,
  },
  {
    windowNumber: 3,
    id: 'okno-3',
    afterHeat: 10,
    title: 'Okno Traktora #3: Wypadki, Kontrowersje i Gorący Park Maszyn',
    subtitle: 'Po 10. biegu (72’–82’ transmisji) — najwyższe tętno meczu i kulisy boksów',
    broadcastWindow: '72:00 – 82:00 min',
    durationMinutes: 10,
    tvAttentionDropPct: 72,
    smartphoneSpikePct: 89,
    fanPsychology:
      'Trzecia seria przynosi ostre wejścia pod łokieć, wykluczenia sędziowskie i nerwy u mechaników. Widzowie natychmiast szukają na YouTube i w Google powtórek stykowych akcji oraz reakcji z parku maszyn.',
    googleLivePhrases: liveGoogle.filter((q) => /wypadek/.test(q)),
    youtubeLivePhrases: liveYoutube.filter((q) => /wypadek/.test(q)),
    semanticLeakWarning:
      'W próbie badawczej aż 20 fraz (10 Google + 10 YouTube) dotyczy wyłącznie wypadków („żużel wypadek 2026”, „wypadek cierniaka”, „wypadek w toruniu”). Jeśli liga nie poda bezpiecznego, eksperckiego klipu z analizą i komunikatem medycznym, ruch przejmują amatorskie nagrania ekranu TV.',
    microFormat30s: {
      formatName: '30s Shorts z Parku Maszyn: „Podsłuchane w Boksie & Analiza Łuku”',
      hookTitle:
        'Gorąco w parku maszyn przed 4. serią! Decyzja sędziego i zmiana motocykla w 30 sekund',
      timeline0to10s:
        'Surowe 8 sekund z mikrofonu kierunkowego w boksie: mechanicy wymieniają koło / dyszę pod presją czasu.',
      timeline10to22s:
        'Stop-klatka z analizą toru jazdy w spornym łuku (dlaczego sędzia włączył czerwone światło).',
      timeline22to30s:
        'Komunikat „Bezpieczny Tor” partnera technologicznego/ubezpieczeniowego (np. jak zadziałała dmuchana banda Air-Fence).',
      interactiveCta: 'Werdykt kibiców Live: „Kogo wykluczyłbyś w 10. biegu?”',
      idealSponsorVertical: 'Motoryzacja Bezpieczeństwo, Medycyna Sportowa, Narzędzia Warsztatowe & Napoje Zero',
      proofFromSupply:
        'Klip CANAL+ „FURIA PEDERSENA W PARKU MASZYN” osiągnął 72 888 wyświetleń w 5 minutowym formacie — surowa emocja z boksu to magnes kliknięć.',
    },
    conversionMultiplier: 1.28,
  },
  {
    windowNumber: 4,
    id: 'okno-4',
    afterHeat: 13,
    title: 'Okno Traktora #4: Stawka Biegów Nominowanych 14–15 i Play-Off',
    subtitle: 'Po 13. biegu (98’–108’ transmisji) — najdłuższa przerwa przed wielkim finałem wieczoru',
    broadcastWindow: '98:00 – 108:00 min',
    durationMinutes: 10,
    tvAttentionDropPct: 61,
    smartphoneSpikePct: 86,
    fanPsychology:
      'Menedżerowie zgłaszają obsadę biegów 14. i 15., a traktory przygotowują nawierzchnię pod decydujące starcie dnia. Cała Polska liczy małe punkty do bonusu dwumeczowego i układu fazy Play-Off.',
    googleLivePhrases: liveGoogle.filter((q) =>
      /tabela play off|skrót|wyniki|tabela 1 liga|tabela 2 liga|tabela grand prix/.test(q)
    ),
    youtubeLivePhrases: liveYoutube.filter((q) =>
      /skrót meczu|skrot|skróty|najlepsze biegi|kto wygrał mecz/.test(q)
    ),
    semanticLeakWarning:
      'Widzowie nieobecni przed TV wpisują już „kto wygrał mecz” i „pge ekstraliga skrót meczu”. Brak natychmiastowego 30-sekundowego zwiastuna Biegów Nominowanych marnuje szansę na ściągnięcie spóźnionych widzów na ostatnie 12 minut transmisji!',
    microFormat30s: {
      formatName: '30s Shorts Finałowy: „Karta Nominowanych: O co jadą w 15. biegu?”',
      hookTitle:
        '44:34 przed nominowanymi! Ile punktów potrzebują goście do bonusu i Play-Off? [30 s]',
      timeline0to10s:
        'Grafika 4 nazwisk nominowanych do Biegu 15 (jak karta walki wieczoru MMA/F1) z ich dzisiejszym dorobkiem.',
      timeline10to22s:
        'Jasny próg matematyczny: „Wynik 5:1 daje gospodarzom pełną pulę 3 dużych punktów w tabeli Play-Off”.',
      timeline22to30s:
        'Kod rabatowy / oferta Flash ważna wyłącznie przez 15 minut do zakończenia Biegu 15 (impuls zakupowy post-win).',
      interactiveCta: 'Flash-Oferta Sponsora aktywna do flagi w szachownicę (QR / Link w bio)',
      idealSponsorVertical: 'Q-Commerce / Delivery Jedzenia, Retail, E-commerce & Sponsorzy Tytularni Ligi',
      proofFromSupply:
        'Finałowe biegi sezonu („CO ZA FINAŁ! NAJLEPSZY BIEG SEZONU?” – 225 240 wyśw., „OBRONILI TYTUŁ” – 92 973 wyśw.) generują najwyższy współczynnik konwersji emocjonalnej.',
    },
    conversionMultiplier: 1.22,
  },
]
