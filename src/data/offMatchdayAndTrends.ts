import rawDataset from './puls_metanolu_data.json'

export interface OffMatchdayScheduleItem {
  dayShort: string
  dayName: string
  themeTitle: string
  strategicRole: string
  recommendedFormat: string
  publicationWindow: string
  targetAudience: 'Metropolie & Gen-Z' | 'Fani F1 & Moto' | 'Cała Polska (Lifestyle)' | 'Bastiony + Nowi Widzowie'
  realGoogleQueries: string[]
  realYoutubeQueries: string[]
  benchmarkProof: {
    title: string
    views: string
    lesson: string
  }
  editorialExecution: string
  commercialSlot: string
}

export interface StarAndClubAuditCard {
  id: string
  name: string
  entityType: 'Gwiazda Ligi' | 'Marka Klubowa'
  realGoogleSample: string[]
  realYoutubeSample: string[]
  strategicDiagnosis: string
  monetizationMove: string
}

export interface TimelinePoint {
  period: string
  seriesValues: Record<string, number>
  editorialNote?: string
}

export interface GeoVoivodeshipRow {
  region: string
  value: number
  secondaryValue?: number
  zoneType: 'Bastion Tradycyjny' | 'Metropolia Wzrostu (Luka)' | 'Region Rozwojowy'
  populationMln: number
  commercialPotentialNote: string
}

export interface ParsedTrendsData {
  mode: 'timeline' | 'geomap'
  sourceLabel: string
  isCustomUpload: boolean
  seriesNames: string[]
  timelineRows: TimelinePoint[]
  geoRows: GeoVoivodeshipRow[]
  executiveTakeaway: string
}

const workshopG = rawDataset.intents_by_segment.warsztat_dni_bezmeczowe.google
const workshopY = rawDataset.intents_by_segment.warsztat_dni_bezmeczowe.youtube
const starsG = rawDataset.intents_by_segment.gwiazdy_i_kluby.google
const starsY = rawDataset.intents_by_segment.gwiazdy_i_kluby.youtube
const metroG = rawDataset.intents_by_segment.bariera_wejscia_metropolie.google

export const OFF_MATCHDAY_CALENDAR: OffMatchdayScheduleItem[] = [
  {
    dayShort: 'PON',
    dayName: 'Poniedziałek',
    themeTitle: '„Czarna Skrzynka Parku Maszyn” — Surowy Debrief bez Krawatów',
    strategicRole: 'Przedłużenie adrenaliny niedzielnego meczu zamiast 90-minutowej debaty w studiu',
    recommendedFormat: 'Kulisy (8–12 min) + 2 Shortsy z mikrofonów w boksach',
    publicationWindow: '17:30 (powrót z pracy / komunikacja miejska)',
    targetAudience: 'Bastiony + Nowi Widzowie',
    realGoogleQueries: [
      'dominik kubera kontuzja',
      'dominik kubera stracil palec',
      'artem laguta kontuzja',
      'patryk dudek zuzel',
    ],
    realYoutubeQueries: [
      'patryk dudek upadek imp 2026',
      'dominik kubera crash 2026',
      'artiom łaguta crash',
      'bartosz zmarzlik najlepsze biegi',
    ],
    benchmarkProof: {
      title: 'FURIA PEDERSENA W PARKU MASZYN... LIGA OD KUCHNI (CANAL+ SPORT)',
      views: '72 888 wyśw. (w 5 min 26 s)',
      lesson: 'Autentyczne emocje w boksie robią wielokrotnie większy zasięg niż studyjne „Kolegium Żużlowe”.',
    },
    editorialExecution:
      'Zamiast zapraszać działaczy do oceny sędziego — 8-minutowy montaż z odsłuchów komunikacji mechanik–zawodnik, raport medyczny o zdrowiu liderów i analiza kluczowej zmiany przełożeń.',
    commercialSlot: 'Partner Regeneracji i Bezpieczeństwa (Medycyna prywatna, Ubezpieczenia, Suplementacja)',
  },
  {
    dayShort: 'WT',
    dayName: 'Wtorek',
    themeTitle: '„Ekonomia Czarnego Sportu” — Faktury, Kontrakty i Ceny Części',
    strategicRole: 'Zagospodarowanie ogromnej luki zapytań o pieniądze w dni bezmeczowe',
    recommendedFormat: 'Explainer Biznesowy (7–10 min) + Infografika Shorts (45 s)',
    publicationWindow: '18:00 (prime-time analityczny YouTube)',
    targetAudience: 'Metropolie & Gen-Z',
    realGoogleQueries: workshopG.filter((q) =>
      /zarobki|ile kosztuje|cena|za punkt/.test(q)
    ).slice(0, 6),
    realYoutubeQueries: ['silnik żużlowy', 'motocykl żużlowy'],
    benchmarkProof: {
      title: 'Ile kosztuje MOTOCYKL ŻUŻLOWY? (Strefa Żużla)',
      views: '59 103 wyśw. (w 3 min 29 s)',
      lesson: 'Proste pytanie o pieniądze w tytule bije o 2200% oficjalny vlog o błotniku i siodełku (2 579 wyśw.).',
    },
    editorialExecution:
      'Rozbicie realnego budżetu zawodnika na czynniki pierwsze: ile kosztuje nowy silnik GM, ile zostaje z „punktówki” po opłaceniu tunera i teamu, porównanie stawek w Polsce, Szwecji i Anglii.',
    commercialSlot: 'Fintech, Bankowość dla Przedsiębiorców, Leasing Flotowy & Grupa OLX / OtoMoto',
  },
  {
    dayShort: 'ŚR',
    dayName: 'Środa',
    themeTitle: '„Laboratorium Metanolu” — Ekstremalna Inżynieria dla Fanów F1',
    strategicRole: 'Przejęcie widowni technologicznej i motoryzacyjnej w środku tygodnia',
    recommendedFormat: 'Wideo Warsztatowe (10–14 min) prowadzone z tunerem / twórcą moto',
    publicationWindow: '19:00',
    targetAudience: 'Fani F1 & Moto',
    realGoogleQueries: workshopG.filter((q) =>
      /metanol|kevlar|tuner|holloway|budowa|dane techniczne|moc|pojemnosc/.test(q)
    ).slice(0, 6),
    realYoutubeQueries: workshopY,
    benchmarkProof: {
      title: '#46 Coobcio & Basia - Jak działa motocykl żużlowy? (Fairlady Z.)',
      views: '38 281 wyśw. (gościnny kanał tuningowy!)',
      lesson: 'Gdy o żużlu opowiada zewnętrzny autorytet motoryzacyjny, materiał otwiera zupełnie nową widownię.',
    },
    editorialExecution:
      'Współprace crossowe z czołowymi polskimi kanałami motoryzacyjnymi i popularyzatorami nauki: test hamowni, spalanie metanolu w kamerze termowizyjnej, tajemnice warsztatu Ashleya Hollowaya.',
    commercialSlot: 'Koncerny Paliwowo-Energetyczne, Oleje Syntetyczne, Elektronarzędzia & Dealerzy Auto',
  },
  {
    dayShort: 'CZW',
    dayName: 'Czwartek',
    themeTitle: '„Ludzie za Przyłbicą” — Biografie, Dom, Biznes i Lifestyle Gwiazd',
    strategicRole: 'Budowa ogólnopolskich celebrytów sportowych poza bańką stadionową',
    recommendedFormat: 'Portret Dokumentalny (12–16 min) + Rolki Lifestyle',
    publicationWindow: '18:30',
    targetAudience: 'Cała Polska (Lifestyle)',
    realGoogleQueries: [
      'bartosz zmarzlik majątek',
      'bartosz zmarzlik żona',
      'bartosz zmarzlik wykształcenie',
      'patryk dudek gdzie mieszka',
      'dominik kubera rodzice',
      'artem laguta instagram',
    ],
    realYoutubeQueries: [
      'bartosz zmarzlik wywiad',
      'bartosz zmarzlik glos',
      'patryk dudek wywiad',
      'dominik kubera wywiad',
    ],
    benchmarkProof: {
      title: 'Treningowe kółka Bartosza Zmarzlika (StalGorzow1947) / Mały Zmarzlik 2006',
      views: '297 384 wyśw. / 72 281 wyśw.',
      lesson: 'Polacy szukają ludzkiej twarzy mistrzów (rodzina, dom, droga na szczyt, oficjalny sklep/merch).',
    },
    editorialExecution:
      'Format „24 godziny z mistrzem poza torem”: przygotowanie motoryczne, rodzina, inwestycje i własne marki odzieżowe (`sklep` pojawia się przy Zmarzliku, Dudku, Kuberze i każdym klubie!).',
    commercialSlot: 'Marki Zegarkowe, Moda Męska, Motoryzacja Premium, Bankowość Prywatna & E-commerce Merch',
  },
  {
    dayShort: 'PT',
    dayName: 'Piątek',
    themeTitle: '„Most dla Metropolii” — 60 Sekund przed Weekendem dla Nowych Widzów',
    strategicRole: 'Otwarcie weekendowego lejka dla Warszawy, Krakowa, Trójmiasta i Poznania',
    recommendedFormat: 'Seria Shorts (<60 s) pod dystrybucję organiczną i płatną',
    publicationWindow: '15:00 (początek weekendu)',
    targetAudience: 'Metropolie & Gen-Z',
    realGoogleQueries: metroG.filter((q) =>
      /dlaczego w lewo|czarny sport|ile trwa mecz|jak sie ubrac|pge narodowy bilety/.test(q)
    ).slice(0, 6),
    realYoutubeQueries: [
      'żużel o co chodzi',
      'żużel zasady',
      'żużel pge narodowy',
      'żużel grand prix warszawa',
    ],
    benchmarkProof: {
      title: 'Shorts (<70 s) w próbie badawczej Puls Metanolu',
      views: 'Średnio 485 265 wyśw. (przy zaledwie 3 filmach w bazie!)',
      lesson: 'Format pionowy ma 17× wyższą siłę przebicia do osób niebędących jeszcze kibicami żużla.',
    },
    editorialExecution:
      'Krótkie, prowokujące pytania fizyczne i kulturowe („Dlaczego skręcają tylko w lewo?”, „Co czujesz w 1. rzędzie?”) spięte z linkiem do zakupu biletu lub pakietu streamingowego na niedzielę.',
    commercialSlot: 'Aplikacje Streamingowe, Napoje Zero, Sieci Convenience & Przewoźnicy Kolejowi/Miejscy',
  },
  {
    dayShort: 'SOB',
    dayName: 'Sobota',
    themeTitle: '„Stawka Niedzieli & SGP” — Pojedynki 1-na-1 zamiast Szyfrów #GORLUB',
    strategicRole: 'Rozgrzanie intencji meczowej i odzyskanie ruchu miejskiego przed niedzielą',
    recommendedFormat: 'Zapowiedź Pojedynku (3–5 min) + Karuzela Statystyk Live',
    publicationWindow: '16:00 (przed wieczornym Grand Prix / niedzielną kolejką)',
    targetAudience: 'Bastiony + Nowi Widzowie',
    realGoogleQueries: [
      'sparta wrocław - apator toruń transmisja',
      'motor lublin bilety',
      'stal gorzów bilety',
      'falubaz skład 2027',
      'unia leszno sparta wrocław',
      'polonia bydgoszcz bilety',
    ],
    realYoutubeQueries: [
      'sparta wrocław motor lublin',
      'apator toruń motor lublin',
      'falubaz stal gorzów',
      'stal gorzów ultras',
    ],
    benchmarkProof: {
      title: 'CO ZA FINAŁ! NAJLEPSZY BIEG SEZONU? DEKADY? (Eurosport Polska)',
      views: '225 240 wyśw.',
      lesson: 'Sprzedaje się starcie charakterów i historyczna stawka, a nie suchy numer rundy w nawiasie.',
    },
    editorialExecution:
      'Zwiastun kolejki zbudowany jak zapowiedź gali boksu/F1: jedno główne starcie liderów na mecz (np. Zmarzlik vs Bewley/Łaguta), jasna stawka punktowa i zero niezrozumiałych skrótów.',
    commercialSlot: 'Sponsor Tytularny Ligi, Broadcaster TV/Online & Legalni Bukmacherzy',
  },
]

export const STARS_AND_CLUBS_AUDIT: StarAndClubAuditCard[] = [
  {
    id: 'zmarzlik',
    name: 'Bartosz Zmarzlik',
    entityType: 'Gwiazda Ligi',
    realGoogleSample: starsG.filter((q) => q.includes('zmarzlik')).slice(0, 6),
    realYoutubeSample: starsY.filter((q) => q.includes('zmarzlik')).slice(0, 4),
    strategicDiagnosis:
      'Jedyny żużlowiec o pełnej rozpoznawalności ogólnopolskiej (1,56 mln wyśw. w 12 filmach). Polacy pytają o majątek, żonę, wykształcenie, wzrost i oficjalny sklep.',
    monetizationMove: 'Flagowa twarz kampanii otwierających Warszawę i Kraków na żużel.',
  },
  {
    id: 'kubera-dudek-laguta',
    name: 'Kubera • Dudek • Łaguta',
    entityType: 'Gwiazda Ligi',
    realGoogleSample: [
      'dominik kubera stracil palec',
      'dominik kubera sklep',
      'patryk dudek gdzie mieszka',
      'patryk dudek sklep',
      'artem laguta instagram',
      'artem laguta world champion',
    ],
    realYoutubeSample: [
      'dominik kubera wywiad',
      'patryk dudek upadek imp 2026',
      'artem laguta speedway',
    ],
    strategicDiagnosis:
      'Silny popyt na historie powrotu po dramatycznych kontuzjach („stracił palec”), życie rodzinne i własny e-commerce zawodników (`sklep`).',
    monetizationMove: 'Miniserial dokumentalny o cenie sukcesu i odporności psychicznej.',
  },
  {
    id: 'motor-lublin-collision',
    name: 'Motor Lublin & Kluby Wielosekcyjne',
    entityType: 'Marka Klubowa',
    realGoogleSample: [
      'motor lublin – legia warszawa mecze',
      'motor lublin żużel',
      'apator toruń piłka nożna',
      'falubaz zielona góra piłka nożna',
      'polonia bydgoszcz piłka nożna',
    ],
    realYoutubeSample: [
      'motor lublin prezentacja ndiaye',
      'motor lublin wisła płock skrót meczu',
      'apator toruń siła motoru',
    ],
    strategicDiagnosis:
      'KRYTYCZNY WNIOSEK Z DANYCH: W Lublinie piłkarska Ekstraklasa przejęła znaczną część ogólnych fraz „Motor Lublin”. Podobne rozmycie z piłką występuje w Bydgoszczy, Toruniu i Zielonej Górze.',
    monetizationMove: 'Pozycjonowanie wideo przez unikalne atrybuty speedwaya (metanol, ryk silników, nazwiska mistrzów), a nie sam herb miejski.',
  },
  {
    id: 'bastion-derbies',
    name: 'Sparta • Apator • Stal • Falubaz • Unia',
    entityType: 'Marka Klubowa',
    realGoogleSample: [
      'sparta wrocław bilety',
      'apator toruń bilety',
      'stal gorzów poznań',
      'unia leszno sklep',
      'falubaz sklep',
    ],
    realYoutubeSample: [
      'sparta wrocław motor lublin',
      'falubaz stal gorzów',
      'stal gorzów doping',
      'unia leszno hymn',
    ],
    strategicDiagnosis:
      'Wysoka intencja zakupowa (`bilety`, `sklep`) oraz silny folklor trybun (`piosenka`, `hymn`, `doping`), a fraza „stal gorzów poznań” pokazuje migrację kibiców do dużych aglomeracji.',
    monetizationMove: 'Kampanie regionalne geolokalizowane na 60 km wokół metropolii (Wrocław, Poznań, Trójmiasto–Toruń/Grudziądz).',
  },
]

export const REFERENCE_TIMELINE_DATA: ParsedTrendsData = {
  mode: 'timeline',
  sourceLabel: 'Wbudowane dane referencyjne PL (Model Sezonowości Google Trends)',
  isCustomUpload: false,
  seriesNames: [
    'Popyt meczowy („żużel na żywo / tabela”)',
    'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)',
  ],
  timelineRows: [
    { period: 'Sty', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 9, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 18 }, editorialNote: 'Cisza zimowa — luka na serie warsztatowe' },
    { period: 'Lut', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 12, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 24 }, editorialNote: 'Budowa silników i sprzedaż biletów Warszawa' },
    { period: 'Mar', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 28, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 35 }, editorialNote: 'Pierwsze sparingi i składy' },
    { period: 'Kwi', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 68, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 52 }, editorialNote: 'Start PGE Ekstraligi' },
    { period: 'Maj', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 84, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 96 }, editorialNote: 'PIK STOŁECZNY: PGE Narodowy Warszawa!' },
    { period: 'Cze', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 79, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 48 }, editorialNote: 'Runda zasadnicza — spadki wtorek–piątek' },
    { period: 'Lip', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 76, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 44 }, editorialNote: 'Środek lata i SGP' },
    { period: 'Sie', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 92, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 58 }, editorialNote: 'Start fazy Play-Off' },
    { period: 'Wrz', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 100, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 63 }, editorialNote: 'Finały PGE Ekstraligi i walka o złoto SGP' },
    { period: 'Paź', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 38, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 31 }, editorialNote: 'Giełda transferowa i podsumowania zarobków' },
    { period: 'Lis', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 16, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 26 }, editorialNote: 'Okno transferowe i ogłoszenia kontraktów' },
    { period: 'Gru', seriesValues: { 'Popyt meczowy („żużel na żywo / tabela”)': 10, 'Popyt metropolii i warsztatu („PGE Narodowy / zasady / silnik”)': 21 }, editorialNote: 'Prezenty świąteczne (merch gwiazd i bilety GP)' },
  ],
  geoRows: [],
  executiveTakeaway:
    'W maju intencja stołeczna i ciekawościowa osiąga szczyt (96/100 dzięki PGE Narodowemu), po czym liga traci kontakt z widzem z dużych miast aż do kolejnej wiosny. Kalendarz „Dni Bez Metanolu” zamienia niedzielny pik w całotygodniowy strumień reklamowy.',
}

export const REFERENCE_GEOMAP_DATA: ParsedTrendsData = {
  mode: 'geomap',
  sourceLabel: 'Wbudowane dane referencyjne PL (Podział Wojewódzki: Bastiony vs Metropolie)',
  isCustomUpload: false,
  seriesNames: ['Indeks Zainteresowania Żużlem (0–100)'],
  timelineRows: [],
  geoRows: [
    { region: 'Województwo lubuskie', value: 100, zoneType: 'Bastion Tradycyjny', populationMln: 0.98, commercialPotentialNote: 'Gorzów Wlkp. + Zielona Góra — absolutne nasycenie (100/100), ale niespełna 1 mln mieszkańców.' },
    { region: 'Województwo kujawsko-pomorskie', value: 88, zoneType: 'Bastion Tradycyjny', populationMln: 2.0, commercialPotentialNote: 'Toruń, Bydgoszcz, Grudziądz — rdzeń tradycyjnej widowni telewizyjnej.' },
    { region: 'Województwo wielkopolskie', value: 59, zoneType: 'Bastion Tradycyjny', populationMln: 3.49, commercialPotentialNote: 'Leszno, Ostrów, Gniezno, Piła + rosnąca konwersja aglomeracji poznańskiej.' },
    { region: 'Województwo dolnośląskie', value: 54, zoneType: 'Bastion Tradycyjny', populationMln: 2.88, commercialPotentialNote: 'Wrocław (Sparta) jako wzorcowy model nowoczesnego stadionu miejskiego.' },
    { region: 'Województwo lubelskie', value: 52, zoneType: 'Bastion Tradycyjny', populationMln: 2.01, commercialPotentialNote: 'Efekt sukcesów Motoru Lublin — wysoka frekwencja, konkurencja o uwagę z piłką.' },
    { region: 'Województwo śląskie', value: 39, zoneType: 'Region Rozwojowy', populationMln: 4.32, commercialPotentialNote: 'Częstochowa + Rybnik: 4,3 mln konsumentów z niewykorzystanym potencjałem konurbacji katowickiej.' },
    { region: 'Województwo podkarpackie', value: 36, zoneType: 'Region Rozwojowy', populationMln: 2.07, commercialPotentialNote: 'Rzeszów + Krosno — silny głód widowisk stadionowych na południowym wschodzie.' },
    { region: 'Województwo łódzkie', value: 29, zoneType: 'Region Rozwojowy', populationMln: 2.36, commercialPotentialNote: 'Centralna Polska z nowoczesną Moto Areną Łódź — łącznik z Mazowszem.' },
    { region: 'Województwo opolskie', value: 27, zoneType: 'Region Rozwojowy', populationMln: 0.94, commercialPotentialNote: 'Tradycje opolskie i bliskość Wrocławia/Częstochowy.' },
    { region: 'Województwo pomorskie', value: 24, zoneType: 'Metropolia Wzrostu (Luka)', populationMln: 2.36, commercialPotentialNote: 'Trójmiasto: wysoka siła nabywcza, luka komunikacyjna mimo tradycji w Gdańsku.' },
    { region: 'Województwo mazowieckie', value: 22, zoneType: 'Metropolia Wzrostu (Luka)', populationMln: 5.51, commercialPotentialNote: 'KLUCZOWA PULA PIENIĘDZY: 5,51 mln mieszkańców, centrale sponsorów i 24 frazy o PGE Narodowym!' },
    { region: 'Województwo zachodniopomorskie', value: 19, zoneType: 'Metropolia Wzrostu (Luka)', populationMln: 1.63, commercialPotentialNote: 'Szczecin w zasięgu oddziaływania Gorzowa Wlkp. (droga S3).' },
    { region: 'Województwo małopolskie', value: 16, zoneType: 'Metropolia Wzrostu (Luka)', populationMln: 3.43, commercialPotentialNote: 'Kraków + Tarnów: 3,43 mln mieszkańców czekających na nowoczesny storytelling wideo.' },
    { region: 'Województwo świętokrzyskie', value: 15, zoneType: 'Region Rozwojowy', populationMln: 1.17, commercialPotentialNote: 'Naturalne zaplecze ekspansji między Lublinem, Częstochową a Rzeszowem.' },
    { region: 'Województwo warmińsko-mazurskie', value: 13, zoneType: 'Metropolia Wzrostu (Luka)', populationMln: 1.36, commercialPotentialNote: 'Biała plama na mapie ligowej — docieranie wyłącznie przez formaty cyfrowe i gwiazdy.' },
    { region: 'Województwo podlaskie', value: 11, zoneType: 'Metropolia Wzrostu (Luka)', populationMln: 1.14, commercialPotentialNote: 'Najniższe nasycenie organiczne — poligon dla wiralowych Shortsów o fizyce sportu.' },
  ],
  executiveTakeaway:
    'Lubuskie i Kujawsko-Pomorskie generują 88–100 pkt intensywności, ale liczą łącznie zaledwie 2,98 mln mieszkańców. Mazowieckie i Małopolskie to aż 8,94 mln zamożnych konsumentów przy indeksie 16–22 pkt — każde +10 pkt wzrostu w tych dwóch regionach podwaja ogólnopolską wycenę sponsorską ligi.',
}

export const SAMPLE_GOOGLE_TRENDS_CSV_TIMELINE = `Kategoria: Wszystkie kategorie

Tydzień;żużel: (Polska);pge narodowy żużel: (Polska);zarobki żużlowców: (Polska)
2026-03-01;24;19;15
2026-03-15;31;25;18
2026-04-05;74;34;29
2026-04-19;79;42;31
2026-05-03;85;68;35
2026-05-17;91;100;48
2026-06-07;78;22;27
2026-06-21;82;18;25
2026-07-12;77;16;24
2026-08-09;89;21;33
2026-09-06;96;24;39
2026-09-27;100;29;44
2026-10-18;36;14;52
2026-11-15;18;12;38
`

function splitCsvLine(line: string, delimiter: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      inQuotes = !inQuotes
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  result.push(current.trim())
  return result
}

function parseTrendNumeric(raw: string | undefined): number {
  if (!raw) return 0
  const cleaned = raw.replace(/%/g, '').trim()
  if (cleaned === '<1' || cleaned === '< 1') return 0.5
  const normalized = cleaned.replace(',', '.')
  const num = Number(normalized)
  return Number.isFinite(num) ? num : 0
}

function classifyRegionMeta(regionRaw: string): Pick<
  GeoVoivodeshipRow,
  'zoneType' | 'populationMln' | 'commercialPotentialNote'
> {
  const r = regionRaw.toLowerCase()
  if (/lubuskie|kujawsko|wielkopolskie|dolnośląskie|dolnoslaskie|lubelskie/.test(r)) {
    return {
      zoneType: 'Bastion Tradycyjny',
      populationMln: /wielkopol/.test(r) ? 3.49 : /dolno/.test(r) ? 2.88 : 1.65,
      commercialPotentialNote: 'Wysokie nasycenie kibicowskie — baza frekwencji i lojalności klubowej.',
    }
  }
  if (/mazowieckie|małopolskie|malopolskie|pomorskie|zachodniopomorskie|warmińsko|podlaskie|warszawa|kraków|gdańsk/.test(r)) {
    return {
      zoneType: 'Metropolia Wzrostu (Luka)',
      populationMln: /mazow/.test(r) ? 5.51 : /małopol|malopol/.test(r) ? 3.43 : 2.1,
      commercialPotentialNote:
        'Duże miasta i miliony nowych widzów — idealne miejsce pod krótkie wideo i proste wyjaśnienia.',
    }
  }
  return {
    zoneType: 'Region Rozwojowy',
    populationMln: 2.2,
    commercialPotentialNote: 'Region pomostowy — potencjał wzrostu przy kampaniach wokół gwiazd reprezentacji.',
  }
}

export function parseGoogleTrendsCsv(
  rawText: string,
  fileName: string
): ParsedTrendsData {
  const cleanText = rawText.replace(/^\uFEFF/, '')
  const rawLines = cleanText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)

  if (rawLines.length < 2) {
    throw new Error('Plik CSV jest pusty lub zawiera mniej niż 2 wiersze danych.')
  }

  // Detect header row (skip Google Trends preamble like "Kategoria: Wszystkie kategorie")
  let headerIdx = 0
  for (let i = 0; i < Math.min(rawLines.length, 8); i++) {
    const line = rawLines[i]
    const hasSep = line.includes(',') || line.includes(';')
    const looksLikePreamble =
      /^(kategoria|category|podregion|time|czas):/i.test(line) &&
      !/(tydzień|miesiąc|dzień|week|month|day|region|województwo|subregion|kraj|miasto)[,;]/i.test(
        line
      )
    if (hasSep && !looksLikePreamble) {
      headerIdx = i
      break
    }
  }

  const headerLine = rawLines[headerIdx]
  const delimiter =
    headerLine.split(';').length > headerLine.split(',').length ? ';' : ','
  const headers = splitCsvLine(headerLine, delimiter)

  if (headers.length < 2) {
    throw new Error(
      'Nie rozpoznano kolumn CSV. Upewnij się, że plik pochodzi z Google Trends (multiTimeline.csv lub geoMap.csv).'
    )
  }

  const firstColLower = headers[0].toLowerCase()
  const dataLines = rawLines.slice(headerIdx + 1)

  // Check if first column values look like dates or regions
  const firstDataCells = dataLines
    .slice(0, 5)
    .map((l) => splitCsvLine(l, delimiter)[0] ?? '')
  const looksLikeTimeline =
    /tydzień|miesiąc|dzień|czas|data|week|month|day|date|time/i.test(firstColLower) ||
    firstDataCells.some((c) => /^\d{4}[-/]\d{2}/.test(c))

  const seriesNames = headers
    .slice(1)
    .map((h) => h.replace(/:\s*\(.*?\)\s*$/, '').trim())
    .filter(Boolean)

  if (looksLikeTimeline) {
    const timelineRows: TimelinePoint[] = dataLines
      .map((line) => {
        const cols = splitCsvLine(line, delimiter)
        if (!cols[0]) return null
        const seriesValues: Record<string, number> = {}
        seriesNames.forEach((sName, idx) => {
          seriesValues[sName] = parseTrendNumeric(cols[idx + 1])
        })
        return {
          period: cols[0],
          seriesValues,
        }
      })
      .filter((r): r is TimelinePoint => r !== null)

    if (timelineRows.length === 0) {
      throw new Error('Brak poprawnych wierszy czasowych w pliku multiTimeline.csv.')
    }

    const primarySeries = seriesNames[0]
    const peakRow = [...timelineRows].sort(
      (a, b) => (b.seriesValues[primarySeries] ?? 0) - (a.seriesValues[primarySeries] ?? 0)
    )[0]

    return {
      mode: 'timeline',
      sourceLabel: `Wgrany plik Google Trends: ${fileName} (${timelineRows.length} punktów czasowych)`,
      isCustomUpload: true,
      seriesNames,
      timelineRows,
      geoRows: [],
      executiveTakeaway: `Zanalizowano ${timelineRows.length} okresów dla serii „${seriesNames.join('”, „')}”. Najwyższy pik popytu przypada na ${peakRow.period} (${peakRow.seriesValues[primarySeries]} pkt) — pozostałe tygodnie wyznaczają okno dla formatów „Dni Bez Metanolu”.`,
    }
  }

  // Otherwise parse as geoMap.csv
  const geoRows: GeoVoivodeshipRow[] = dataLines
    .map((line): GeoVoivodeshipRow | null => {
      const cols = splitCsvLine(line, delimiter)
      if (!cols[0]) return null
      const val = parseTrendNumeric(cols[1])
      const secVal = cols[2] !== undefined ? parseTrendNumeric(cols[2]) : undefined
      const meta = classifyRegionMeta(cols[0])
      return {
        region: cols[0],
        value: val,
        ...(secVal !== undefined ? { secondaryValue: secVal } : {}),
        ...meta,
      }
    })
    .filter((r): r is GeoVoivodeshipRow => r !== null)
    .sort((a, b) => b.value - a.value)

  if (geoRows.length === 0) {
    throw new Error('Brak poprawnych regionów w pliku geoMap.csv.')
  }

  const bastionAvg = Math.round(
    geoRows
      .filter((g) => g.zoneType === 'Bastion Tradycyjny')
      .reduce((s, g, _, arr) => s + g.value / Math.max(1, arr.length), 0)
  )
  const metroAvg = Math.round(
    geoRows
      .filter((g) => g.zoneType === 'Metropolia Wzrostu (Luka)')
      .reduce((s, g, _, arr) => s + g.value / Math.max(1, arr.length), 0)
  )

  return {
    mode: 'geomap',
    sourceLabel: `Wgrany plik Google Trends: ${fileName} (${geoRows.length} regionów)`,
    isCustomUpload: true,
    seriesNames: seriesNames.length ? seriesNames : ['Indeks Regionalny (0–100)'],
    timelineRows: [],
    geoRows,
    executiveTakeaway: `Wgrano rozkład geograficzny (${geoRows.length} jednostek). Średni indeks w Bastionach wynosi ${bastionAvg} pkt wobec ${metroAvg} pkt w Metropoliach Wzrostu — różnica wskazuje bezpośredni potencjał akwizycji sponsorów ogólnopolskich.`,
  }
}
