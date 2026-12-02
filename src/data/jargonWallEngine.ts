import rawDataset from './puls_metanolu_data.json'
import { SCORED_YOUTUBE_VIDEOS, type ScoredYoutubeVideo } from './semanticAudit'

export type JargonClusterId =
  | 'all'
  | 'fizyka_owalu'
  | 'koszty_i_warsztat'
  | 'zarobki_i_rynek'
  | 'pge_narodowy'
  | 'zasady_i_szyfry'
  | 'czas_i_start'

export interface JargonClusterMeta {
  id: JargonClusterId
  label: string
  hermeticityScore: number
}

export interface RealIntentPhrase {
  id: string
  phrase: string
  source: 'Google' | 'YouTube'
  segment: 'bariera_wejscia_metropolie' | 'warsztat_dni_bezmeczowe'
  cluster: Exclude<JargonClusterId, 'all'>
  isFeatured: boolean
}

export interface TransformationBlueprint {
  phraseObj: RealIntentPhrase
  plainContext: string
  todayMistake: {
    matchedVideo: ScoredYoutubeVideo
    secondaryVideo?: ScoredYoutubeVideo
    whyItFails: string
  }
  betterVersion: {
    newTitle: string
    shortsTitle: string
    thumbnailImage: string
    overlayText: string
    durationBadge: string
    hook45s: {
      sec0to8: string
      sec8to25: string
      sec25to45: string
    }
  }
  brandIdea: {
    category: string
    howToShowIt: string
  }
}

export const JARGON_CLUSTERS: JargonClusterMeta[] = [
  { id: 'all', label: 'Wszystkie (113)', hermeticityScore: 78 },
  { id: 'fizyka_owalu', label: 'Fizyka i brak hamulców', hermeticityScore: 74 },
  { id: 'koszty_i_warsztat', label: 'Silnik i metanol', hermeticityScore: 81 },
  { id: 'pge_narodowy', label: 'PGE Narodowy', hermeticityScore: 86 },
  { id: 'zasady_i_szyfry', label: 'Zasady i skróty', hermeticityScore: 89 },
  { id: 'zarobki_i_rynek', label: 'Zarobki i ceny', hermeticityScore: 69 },
  { id: 'czas_i_start', label: 'Ile trwa mecz', hermeticityScore: 72 },
]

function classifyPhraseCluster(
  phrase: string,
  segment: 'bariera_wejscia_metropolie' | 'warsztat_dni_bezmeczowe'
): Exclude<JargonClusterId, 'all'> {
  const q = phrase.toLowerCase()
  if (/narodowy|warszawa/.test(q)) return 'pge_narodowy'
  if (/zarobki|olx|otomoto|allegro|sprzedam|gdzie kupić|cena|ile kosztuje/.test(q)) {
    return /silnik|motocykl/.test(q) && /cena|ile kosztuje/.test(q)
      ? 'koszty_i_warsztat'
      : 'zarobki_i_rynek'
  }
  if (segment === 'warsztat_dni_bezmeczowe') return 'koszty_i_warsztat'
  if (/ksm|zz\b|sec\b|imp\b|dps\b|gp\b|zasady|punktacji|play off|play down|spada|ile lig|ile jest lig/.test(q)) {
    return 'zasady_i_szyfry'
  }
  if (/ile trwa|jak dlugo|ile biegów|ile okrążeń|ile rund|jak sie ubrac|jak zacząć|cały mecz/.test(q)) {
    return 'czas_i_start'
  }
  return 'fizyka_owalu'
}

const FEATURED_SET = new Set([
  'żużel dlaczego w lewo',
  'ile kosztuje nowy silnik żużlowy',
  'metanol żużel',
  'żużel pge narodowy 2026',
  'żużel co to jest ksm',
  'zz zuzel co to',
  'zarobki żużlowców za punkt',
  'żużel ile trwa mecz',
])

function buildAllPhrases(): RealIntentPhrase[] {
  const out: RealIntentPhrase[] = []
  const seen = new Set<string>()

  const pushItems = (
    list: string[],
    source: RealIntentPhrase['source'],
    segment: RealIntentPhrase['segment']
  ) => {
    list.forEach((phrase, idx) => {
      const key = `${source}:${segment}:${phrase}`
      if (seen.has(key)) return
      seen.add(key)
      out.push({
        id: `${segment}-${source === 'Google' ? 'g' : 'yt'}-${idx}`,
        phrase,
        source,
        segment,
        cluster: classifyPhraseCluster(phrase, segment),
        isFeatured: FEATURED_SET.has(phrase.toLowerCase().trim()),
      })
    })
  }

  pushItems(
    rawDataset.intents_by_segment.bariera_wejscia_metropolie.google,
    'Google',
    'bariera_wejscia_metropolie'
  )
  pushItems(
    rawDataset.intents_by_segment.bariera_wejscia_metropolie.youtube,
    'YouTube',
    'bariera_wejscia_metropolie'
  )
  pushItems(
    rawDataset.intents_by_segment.warsztat_dni_bezmeczowe.google,
    'Google',
    'warsztat_dni_bezmeczowe'
  )
  pushItems(
    rawDataset.intents_by_segment.warsztat_dni_bezmeczowe.youtube,
    'YouTube',
    'warsztat_dni_bezmeczowe'
  )

  return out.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
}

export const ALL_JARGON_WALL_PHRASES: RealIntentPhrase[] = buildAllPhrases()

function findVideoById(id: string): ScoredYoutubeVideo {
  return SCORED_YOUTUBE_VIDEOS.find((v) => v.id === id) ?? SCORED_YOUTUBE_VIDEOS[0]
}

export const HERMETIC_SUPPLY_SHOWCASE: ScoredYoutubeVideo[] = [
  findVideoById('IjKyy4pRKV8'), // Błotnik i siodełko
  findVideoById('13bQRyf0H6Y'), // Gaźnik
  findVideoById('qfwtS5cboVM'), // Łańcuchy i motoplat
  findVideoById('XZL7Nzk5mvU'), // DPŚ 2026 na PGE Narodowym
  findVideoById('isHvUQcWigI'), // Boll Fim Speedway World Cup
  findVideoById('wWcXjNBPDK8'), // Do czego służy lewa i prawa noga
  findVideoById('tP0wV--OIo0'), // Adam Bednar vs Zmarzlik #GORLUB
  findVideoById('hT0dmn4YzQs'), // BUCZKOWSKI DOSTAŁ CIOS OD KANCLERZA
  findVideoById('s-C-v4JaN8E'), // Co to Leszno? W Metalkasie na styku
  findVideoById('yNys3WuW-7A'), // Heroes 3 hijack
]

export function generateTransformationForPhrase(
  item: RealIntentPhrase
): TransformationBlueprint {
  const q = item.phrase.toLowerCase().trim()

  // 1. PGE NARODOWY & WARSZAWA
  if (item.cluster === 'pge_narodowy') {
    const isTicketsOrWatch = /bilety|gdzie oglądać|transmisja/.test(q)
    const isResults = /wyniki/.test(q)
    return {
      phraseObj: item,
      plainContext: `Ktoś z Warszawy wpisuje „${item.phrase}” i traktuje ten wieczór jak wielki koncert albo galę na Narodowym — chce poczuć rozmach widowiska, a nie czytać skróty federacji.`,
      todayMistake: {
        matchedVideo: findVideoById('XZL7Nzk5mvU'),
        secondaryVideo: findVideoById('isHvUQcWigI'),
        whyItFails:
          'Film „DPŚ 2026 na PGE Narodowym” ma tylko 2 896 wyświetleń, a „Boll Fim Speedway World Cup” — 2 128. Dla kogoś spoza żużla skrót „DPŚ” nic nie znaczy i nie oddaje ryku 55 tysięcy gardeł pod zamkniętym dachem.',
      },
      betterVersion: {
        newTitle: isTicketsOrWatch
          ? 'Zanim kupisz bilet na Żużel na PGE Narodowym: 5 rzeczy, które zszokują Cię na żywo'
          : isResults
            ? '55 000 ludzi ogłuszyło Warszawę! Zobacz kulisy wielkiej nocy na PGE Narodowym'
            : 'Usypali 4000 ton granitu na środku Warszawy. Kulisy najbardziej szalonej nocy na Narodowym',
        shortsTitle: '110 decybeli pod dachem i ZERO hamulców. Tak brzmi PGE Narodowy',
        thumbnailImage: './images/warsaw-stadium.jpg',
        overlayText: 'BEZ HAMULCÓW W WARSZAWIE',
        durationBadge: '06:45',
        hook45s: {
          sec0to8:
            'Czysty ryk czterech silników na pierwszym łuku pod zamkniętym dachem. „W pięć dni ciężarówki wwożą do centrum Warszawy cztery tysiące ton granitu — tylko na jeden wieczór.”',
          sec8to25:
            'Szybkie ujęcia z krawężnika: „Te motocykle ważą 77 kilo, nie mają ani jednego hamulca i do setki zbierają się szybciej niż bolid Formuły 1.”',
          sec25to45:
            `Konkret pod hasło „${item.phrase}”: „Który sektor wybrać, ile trwa cały wieczór i na kogo patrzeć, gdy pójdzie w górę taśma?”`,
        },
      },
      brandIdea: {
        category: 'Płatności mobilne, sieć 5G, platformy biletowe i przejazdy po mieście',
        howToShowIt:
          'Krótki przewodnik „Jak wejść bez kolejki i gdzie najlepiej widać pierwszy łuk” z linkiem prosto do biletów lub transmisji.',
      },
    }
  }

  // 2. KOSZTY SILNIKA, METANOL, KEVLAR, WARSZTAT
  if (item.cluster === 'koszty_i_warsztat') {
    const isMethanolOrKevlar = /metanol|kevlar/.test(q)
    const isTuner = /tuner|holloway|gm|jawa/.test(q)
    return {
      phraseObj: item,
      plainContext: `Widz wpisuje „${item.phrase}”, bo kręci go mechanika, moc i konkretne kwoty — dokładnie tak samo, jak fanów motoryzacji i Formuły 1.`,
      todayMistake: {
        matchedVideo: findVideoById('IjKyy4pRKV8'),
        secondaryVideo: findVideoById('13bQRyf0H6Y'),
        whyItFails:
          'Oficjalne odcinki o nazwach „Motocykl żużlowy: Błotnik i siodełko” (2 579 wyśw.) czy „Gaźnik” (5 412 wyśw.) brzmią jak podręcznik szkolny. Tymczasem prosty klip „Ile kosztuje MOTOCYKL ŻUŻLOWY?” robi 59 103 wyświetleń.',
      },
      betterVersion: {
        newTitle: isMethanolOrKevlar
          ? q.includes('metanol')
            ? 'Pali się niewidzialnym płomieniem i daje 2,5 s do setki. Dlaczego żużel jedzie na czystym metanolu?'
            : 'Kombinezon z włókna kamizelek kuloodpornych: Jak kevlar ratuje skórę przy 120 km/h?'
          : isTuner
            ? 'Jeden mechanik potrafi dać złoto mistrzostw świata. Zaglądamy na stół tunera silników GM'
            : 'Silnik za 42 000 zł, który wytrzymuje tylko 3 godziny ścigania. Rozbieramy motocykl żużlowy',
        shortsTitle: 'Zero hamulców, jeden bieg i 90 koni w 77 kg. Jak działa ten potwór?',
        thumbnailImage: './images/pitbox-engine.jpg',
        overlayText: '42 000 ZŁ ZA 3 GODZINY',
        durationBadge: '09:20',
        hook45s: {
          sec0to8:
            'Mechanik odpala maszynę na popych w zadymionym boksie. „Ten silnik waży mniej niż duża walizka, kosztuje tyle co używane auto i po trzech godzinach jazdy idzie do rozbiórki.”',
          sec8to25:
            `Zbliżenie na cylinder i opony: „Nie ma tu skrzyni biegów ani tarcz hamulcowych, a do baku leje się czysty metanol.”`,
          sec25to45:
            'Stawka na torze: „Jedna zła dysza przed biegiem i czterdzieści tysięcy złotych zamienia się w chmurę dymu w minutę.”',
        },
      },
      brandIdea: {
        category: 'Paliwa, oleje silnikowe, narzędzia warsztatowe i salony motocyklowe',
        howToShowIt:
          'Wspólny odcinek w warsztacie z licznikiem kosztów części i testem na hamowni.',
      },
    }
  }

  // 3. ZAROBKI ZA PUNKT & RYNEK SPRZĘTU
  if (item.cluster === 'zarobki_i_rynek') {
    const isMarketplace = /olx|otomoto|allegro|sprzedam|gdzie kupić/.test(q)
    return {
      phraseObj: item,
      plainContext: `Hasło „${item.phrase}” wynika z prostego faktu: w żużlu nie ma bezpiecznego etatu — zarabiasz dokładnie tyle, ile punktów przywieziesz na metę.`,
      todayMistake: {
        matchedVideo: findVideoById('KXlonZSE8QQ'),
        secondaryVideo: findVideoById('dcZmPHBAcTI'),
        whyItFails:
          'Rozmowy o pieniądzach są schowane w prawie trzygodzinnych programach („Kasa za wychowanków | Magazyn” — 135 minut, 0 wyświetleń z wyszukiwarki). Nikt spoza środowiska nie poświęci wieczoru na szukanie jednej kwoty.',
      },
      betterVersion: {
        newTitle: isMarketplace
          ? 'Kupujemy używany motocykl żużlowy z OLX za 15 000 zł. Czy to w ogóle odpali?'
          : 'Minuta na torze warta 30 000 zł — albo zero po zerwanym łańcuchu. Jak zarabiają żużlowcy?',
        shortsTitle: 'Jeden bieg z fakturą na stole: Ile zostaje żużlowcowi na rękę?',
        thumbnailImage: './images/pitbox-engine.jpg',
        overlayText: '1 PUNKT = ILE ZŁ?',
        durationBadge: '08:10',
        hook45s: {
          sec0to8:
            'Stoper odlicza 60 sekund: „Piłkarz ma pensję bez względu na wynik. Żużlowiec wyjeżdża pod taśmę jak jednoosobowa firma na własnym ryzyku.”',
          sec8to25:
            `Wyliczenie pod hasło „${item.phrase}”: „Trzy punkty w niedzielę to potężny przelew, ale z tych samych pieniędzy trzeba opłacić mechaników, busa, opony i serwis silnika.”`,
          sec25to45:
            'Kropka nad i: „Policzyliśmy prawdziwy rachunek z jednego meczu w Polsce, Szwecji i Anglii.”',
        },
      },
      brandIdea: {
        category: 'Bankowość dla firm, aplikacje finansowe, leasing i portale ogłoszeniowe',
        howToShowIt:
          'Czytelna plansza „Przychód vs koszty jednego wyścigu” wpleciona w środek odcinka.',
      },
    }
  }

  // 4. ZASADY, KSM, ZZ, PLAY-OFF
  if (item.cluster === 'zasady_i_szyfry') {
    const isKsmOrZz = /ksm|zz\b/.test(q)
    const isPlayoff = /play off|play down|spada/.test(q)
    return {
      phraseObj: item,
      plainContext: `Ktoś usłyszał podczas meczu tajemniczy skrót („${item.phrase}”) i szybko sprawdza w telefonie, o co w ogóle chodzi.`,
      todayMistake: {
        matchedVideo: findVideoById('yNys3WuW-7A'),
        secondaryVideo: findVideoById('XHG-FsKRfJI'),
        whyItFails:
          'Brakuje prostych, nowych wideo o zasadach — do tego stopnia, że w kategorii dla początkujących 140 903 wyświetleń nabił... poradnik do gry Heroes 3 na kanale o nazwie „Żużel”!',
      },
      betterVersion: {
        newTitle: isKsmOrZz
          ? q.includes('zz')
            ? 'Lider w karetce, a drużyna odpala „ZZ”. Najciekawszy przepis w żużlu wyjaśniony w minutę'
            : 'Limit siły drużyny: Czym był KSM i dlaczego jeden ułamek potrafił rozbić skład?'
          : isPlayoff
            ? 'Kto jedzie o złoto, a kto spada z ligi? Zasady Play-Off w 3 minuty'
            : 'Żużel w 180 sekund: Kolory kasków, punkty 3-2-1-0 i zmiany taktyczne bez tajemnic',
        shortsTitle: 'Zrozumiesz zasady żużla szybciej niż spalonego w piłce [45 s]',
        thumbnailImage: './images/hero-night.jpg',
        overlayText: 'ZASADY W 3 MINUTY',
        durationBadge: '03:40',
        hook45s: {
          sec0to8:
            'Cztery kaski na ekranie: „Nie musisz czekać półtorej godziny na jednego gola. Tu każdy wyścig trwa minutę, a kolor kasku od razu zdradza, kto jest z której drużyny.”',
          sec8to25:
            `Proste wyjaśnienie „${item.phrase}”: „Czerwony i niebieski to gospodarze. Biały i żółty to goście. Trzy punkty za zwycięstwo, zero za ostatnie miejsce.”`,
          sec25to45:
            'Zwrot akcji: „A kiedy faworyt przegrywa sześcioma punktami, trener wyciąga asa z rękawa i puszcza lidera dwa razy z rzędu.”',
        },
      },
      brandIdea: {
        category: 'Ubezpieczenia, telewizory i sprzęt audio, zakłady sportowe',
        howToShowIt:
          'Krótki słowniczek puszczany przed najważniejszym meczem weekendu i podsyłany w kodzie QR na bilecie.',
      },
    }
  }

  // 5. CZAS MECZU & PIERWSZA WIZYTA
  if (item.cluster === 'czas_i_start') {
    const isClothingOrStart = /ubrac|zacząć/.test(q)
    return {
      phraseObj: item,
      plainContext: `Zwykłe pytanie przed wyjściem z domu („${item.phrase}”): znajomi albo rodzina chcą wiedzieć, ile trwa mecz i jak wygląda atmosfera na trybunach.`,
      todayMistake: {
        matchedVideo: findVideoById('99ennXO4Fo4'),
        secondaryVideo: findVideoById('BaU5-2evVIY'),
        whyItFails:
          'W wyszukiwarce wyskakują zapisy transmisji długie na 3 godziny i 37 minut (13 056 s) albo nagranie egzaminu teoretycznego na licencję. Nowy widz myśli, że będzie siedział na stadionie pół dnia.',
      },
      betterVersion: {
        newTitle: isClothingOrStart
          ? 'Pierwszy raz na żużlu: Gdzie usiąść, co ubrać i dlaczego zapach metanolu wciąga od startu'
          : '15 wyścigów po 60 sekund w dwie godziny: Jak naprawdę wygląda niedziela na żużlu?',
        shortsTitle: 'Poszliśmy pierwszy raz na żużel. Zero nudy, 15 startów spod taśmy',
        thumbnailImage: './images/tractor-oval.jpg',
        overlayText: '15 BIEGÓW × 60 SEKUND',
        durationBadge: '05:10',
        hook45s: {
          sec0to8:
            'Zegar pokazuje 60.00 s: „Jeden bieg żużlowy trwa krócej niż zaparzenie kawy — cztery okrążenia na pełnym gazie.”',
          sec8to25:
            `Rytm meczu pod pytanie „${item.phrase}”: „Całe spotkanie to 15 takich strzałów zamkniętych w dwie godziny. Między seriami masz czas na jedzenie, rozmowę i rzut oka na traktory równające tor.”`,
          sec25to45:
            'Praktyczna rada: „Tylko nie zakładaj białej bluzy do pierwszego rzędu na łuku — drobinki szlaki lecą aż na trybuny!”',
        },
      },
      brandIdea: {
        category: 'Sieci sklepów, aplikacje z jedzeniem, odzież codzienna i napoje 0%',
        howToShowIt:
          'Poradnik „Mój pierwszy mecz” w mediach społecznościowych miasta na dwa dni przed spotkaniem.',
      },
    }
  }

  // 6. FIZYKA OWALU, BRAK HAMULCÓW, DLACZEGO W LEWO
  const isMaterialConfusion = /materiał|powstaje|zwierze|nie istnieje|dlaczego istniejemy/.test(q)
  return {
    phraseObj: item,
    plainContext: isMaterialConfusion
      ? `Hasło „${item.phrase}” miesza hutniczy żużel ze sportem — świetny pretekst na krótki film o tym, skąd w ogóle wzięła się nazwa „czarny sport”.`
      : `Czysta ludzka ciekawość („${item.phrase}”): ktoś spoza żużlowego miasta chce zrozumieć, jak można pędzić 120 km/h bokiem bez hamulców.`,
    todayMistake: {
      matchedVideo: findVideoById('wWcXjNBPDK8'),
      secondaryVideo: findVideoById('t0QL0yyBJpE'),
      whyItFails:
        'Klip „Do czego służy zawodnikom lewa i prawa noga?” zebrał ledwie 1 617 wyświetleń, a tuż obok algorytm potrafi podrzucić film o... wytopie surówki w piecu hutniczym („Blast Furnace”).',
    },
    betterVersion: {
      newTitle: isMaterialConfusion
        ? 'Od czarnej szlaki z huty po pełne stadiony: Skąd wzięła się polska miłość do żużla?'
        : '120 km/h bokiem o centymetry od bandy i ZERO hamulców. Dlaczego na żużlu skręca się tylko w lewo?',
      shortsTitle: 'Co się stanie, gdy żużlowiec ze strachu zamknie gaz w łuku? [45 s]',
      thumbnailImage: './images/hero-night.jpg',
      overlayText: 'GDZIE JEST HAMULEC?!',
      durationBadge: '05:45',
      hook45s: {
        sec0to8:
          'Zbliżenie na kierownicę: „Spójrz na prawą rękę zawodnika. Pędzi 120 na godzinę prosto w bandę i nie ma ani jednego hamulca.”',
        sec8to25:
          `Zwolnione tempo w łuku pod pytanie „${item.phrase}”: „Żeby skręcić w lewo na sypkiej nawierzchni, musisz dodać gazu do oporu, złamać motocykl bokiem i oprzeć się na stalowej łyżwie pod butem.”`,
        sec25to45:
          'Puenta: „Jeśli spanikujesz i odpuścisz gaz — koło łapie przyczepność i jedziesz prosto w drewnianą ścianę.”',
      },
    },
    brandIdea: {
      category: 'Opony, motoryzacja, kamery sportowe, zegarki i napoje energetyczne',
      howToShowIt:
        'Dynamiczne ujęcia z kamery 240 klatek/s na łuku z pomiarem przeciążenia i prędkości.',
    },
  }
}
