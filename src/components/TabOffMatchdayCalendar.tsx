import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { Download, RotateCcw, Upload } from 'lucide-react'
import {
  OFF_MATCHDAY_CALENDAR,
  REFERENCE_GEOMAP_DATA,
  REFERENCE_TIMELINE_DATA,
  SAMPLE_GOOGLE_TRENDS_CSV_TIMELINE,
  STARS_AND_CLUBS_AUDIT,
  parseGoogleTrendsCsv,
  type ParsedTrendsData,
} from '../data/offMatchdayAndTrends'

export function TabOffMatchdayCalendar() {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(1)
  const [referenceViewMode, setReferenceViewMode] = useState<'timeline' | 'geomap'>(
    'geomap'
  )
  const [customTrends, setCustomTrends] = useState<ParsedTrendsData | null>(null)
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const activeDay = OFF_MATCHDAY_CALENDAR[selectedDayIndex] ?? OFF_MATCHDAY_CALENDAR[0]

  const activeTrends: ParsedTrendsData =
    customTrends ??
    (referenceViewMode === 'timeline'
      ? REFERENCE_TIMELINE_DATA
      : REFERENCE_GEOMAP_DATA)

  const processCsvFile = (file: File) => {
    setUploadError(null)
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const text = String(ev.target?.result ?? '')
        const parsed = parseGoogleTrendsCsv(text, file.name)
        setCustomTrends(parsed)
      } catch (err) {
        setUploadError(
          err instanceof Error
            ? err.message
            : 'Nie udało się odczytać pliku CSV z Google Trends.'
        )
      }
    }
    reader.readAsText(file, 'utf-8')
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processCsvFile(file)
    }
    e.target.value = ''
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      processCsvFile(file)
    }
  }

  const handleDownloadSampleCsv = () => {
    const blob = new Blob([SAMPLE_GOOGLE_TRENDS_CSV_TIMELINE], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'multiTimeline_puls_metanolu_wzor.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const maxTimelineVal =
    activeTrends.mode === 'timeline'
      ? Math.max(
          1,
          ...activeTrends.timelineRows.flatMap((r) =>
            Object.values(r.seriesValues)
          )
        )
      : 100

  return (
    <div className="space-y-8 animate-tab-enter" id="panel-off-matchday-calendar">
      {/* Pit-Box Engine Hero + Corner Google Trends CSV Uploader */}
      <section className="shale-card rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 xl:grid-cols-12">
          <div className="xl:col-span-7 relative min-h-[240px] flex items-end p-6 lg:p-8">
            <img
              src="./images/pitbox-engine.jpg"
              alt="Rozebrany motocykl żużlowy w warsztacie parku maszyn"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e12]/95 via-[#0c0e12]/70 to-transparent" />
            <div className="relative z-10 space-y-2 max-w-xl">
              <h2 className="font-display font-extrabold italic uppercase text-3xl sm:text-4xl text-white leading-none">
                Co publikować, gdy silniki stygną w warsztacie
              </h2>
              <p className="text-sm text-[var(--text-chalk)] leading-relaxed">
                Od poniedziałku do soboty kibice nie przestają szukać żużla — pytają o ceny silników
                GM, spalanie metanolu, zarobki za punkt i życie mistrzów poza torem.
              </p>
            </div>
          </div>

          {/* Corner CSV Uploader */}
          <div className="xl:col-span-5 p-6 bg-[#10141b] border-t xl:border-t-0 xl:border-l border-[var(--line-subtle)] flex flex-col justify-center">
            <div
              id="google-trends-dropzone"
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-xl p-4 transition border border-dashed ${
                isDragging
                  ? 'border-amber-400 bg-amber-400/10'
                  : 'border-[var(--line-strong)] bg-[#161b24]'
              }`}
            >
              <input
                ref={fileInputRef}
                id="google-trends-file-input"
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-sm font-bold text-white">
                    Wgraj CSV z Google Trends Explorer
                  </div>
                  <p className="text-xs text-[var(--text-dust)] leading-snug">
                    Przeciągnij plik <code className="font-tabular text-white">multiTimeline.csv</code>{' '}
                    lub <code className="font-tabular text-white">geoMap.csv</code> z trends.google.pl.
                  </p>
                </div>
                <button
                  id="btn-trigger-csv-upload"
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition cursor-pointer shrink-0 inline-flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Wgraj CSV
                </button>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[var(--line-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                <button
                  id="btn-download-sample-csv"
                  type="button"
                  onClick={handleDownloadSampleCsv}
                  className="text-[var(--methanol-cyan)] hover:underline cursor-pointer inline-flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  Pobierz wzór CSV
                </button>
                {customTrends ? (
                  <button
                    id="btn-reset-reference-trends"
                    type="button"
                    onClick={() => {
                      setCustomTrends(null)
                      setUploadError(null)
                    }}
                    className="text-[var(--helmet-red)] hover:underline cursor-pointer inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Wróć do danych wbudowanych
                  </button>
                ) : (
                  <span className="text-[var(--text-muted)]">
                    Działa na danych wbudowanych PL
                  </span>
                )}
              </div>

              {uploadError && (
                <p className="mt-2 text-xs text-[var(--helmet-red)]">{uploadError}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Monday–Saturday Plan */}
      <section className="shale-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-[var(--line-subtle)]">
          <h3 className="font-display font-bold uppercase text-2xl text-white tracking-wide">
            Rozkład jazdy od poniedziałku do soboty
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-4">
            {OFF_MATCHDAY_CALENDAR.map((item, idx) => {
              const active = idx === selectedDayIndex
              return (
                <button
                  key={item.dayShort}
                  id={`calendar-day-${item.dayShort.toLowerCase()}`}
                  type="button"
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`rounded-xl p-3.5 text-left transition cursor-pointer border flex flex-col justify-between ${
                    active
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                      : 'bg-[#161a22] text-white border-[var(--line-subtle)] hover:bg-[#1d232e]'
                  }`}
                >
                  <div className="flex justify-between text-xs font-tabular">
                    <span className="font-extrabold">{item.dayShort}</span>
                    <span className={active ? 'text-slate-800' : 'text-[var(--text-muted)]'}>
                      {item.publicationWindow.split(' ')[0]}
                    </span>
                  </div>
                  <div className="text-xs font-bold mt-2 line-clamp-2 leading-snug">
                    {item.themeTitle.split(' — ')[0]}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#11151b]">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="text-xs font-tabular text-amber-400">
                {activeDay.dayName} • {activeDay.publicationWindow} • {activeDay.recommendedFormat}
              </div>
              <h4 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-wide mt-1">
                {activeDay.themeTitle}
              </h4>
            </div>

            <p className="text-sm text-[var(--text-chalk)] leading-relaxed">
              {activeDay.editorialExecution}
            </p>

            <div className="pt-3 border-t border-[var(--line-subtle)] text-xs text-[var(--text-dust)]">
              <strong className="text-white">Naturalny partner odcinka:</strong>{' '}
              {activeDay.commercialSlot}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="shale-subcard rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-semibold text-[var(--text-dust)]">
                Hasła z Google i YouTube pod ten dzień:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[...activeDay.realGoogleQueries, ...activeDay.realYoutubeQueries].map((q) => (
                  <span
                    key={q}
                    className="text-[11px] font-tabular px-2 py-0.5 rounded bg-black/40 text-white"
                  >
                    {q}
                  </span>
                ))}
              </div>
            </div>

            <div className="shale-subcard rounded-xl p-4 space-y-1">
              <div className="text-xs font-bold text-white">
                {activeDay.benchmarkProof.title}
              </div>
              <div className="text-xs font-tabular text-[var(--track-green)] font-semibold">
                {activeDay.benchmarkProof.views}
              </div>
              <p className="text-xs text-[var(--text-dust)] leading-relaxed pt-0.5">
                {activeDay.benchmarkProof.lesson}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Trends Map & Seasonality */}
      <section id="google-trends-visualization" className="shale-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-[var(--line-subtle)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h3 className="font-display font-bold uppercase text-2xl text-white tracking-wide">
              {activeTrends.mode === 'geomap'
                ? 'Bastiony żużlowe kontra Warszawa i Kraków'
                : 'Sezonowość zapytań w ciągu roku'}
            </h3>
            <p
              id="trends-active-source-badge"
              className="text-xs text-[var(--text-dust)] mt-0.5 font-tabular"
            >
              {activeTrends.sourceLabel}
            </p>
          </div>

          {!customTrends && (
            <div className="inline-flex rounded-xl p-1 bg-[#0e1116] border border-[var(--line-subtle)] gap-1 self-start">
              <button
                id="btn-ref-geomap"
                type="button"
                onClick={() => setReferenceViewMode('geomap')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  referenceViewMode === 'geomap'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-[var(--text-dust)] hover:text-white'
                }`}
              >
                Województwa
              </button>
              <button
                id="btn-ref-timeline"
                type="button"
                onClick={() => setReferenceViewMode('timeline')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  referenceViewMode === 'timeline'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-[var(--text-dust)] hover:text-white'
                }`}
              >
                Miesiące w roku
              </button>
            </div>
          )}
        </div>

        <div className="p-6 lg:p-7 space-y-6">
          <p className="text-sm text-[var(--text-dust)] leading-relaxed border-l-2 border-amber-400 pl-4">
            {activeTrends.executiveTakeaway}
          </p>

          {activeTrends.mode === 'geomap' ? (
            <div className="space-y-4">
              {/* Simple 3-dot legend instead of repeating badges 16 times */}
              <div className="flex flex-wrap gap-5 text-xs text-[var(--text-dust)]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--methanol-cyan)]" />
                  Bastiony żużlowe
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Duże miasta z luką zasięgową
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                  Pozostałe regiony
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeTrends.geoRows.map((row) => {
                  const isMetroGap = row.zoneType === 'Metropolia Wzrostu (Luka)'
                  const isBastion = row.zoneType === 'Bastion Tradycyjny'
                  return (
                    <div
                      key={row.region}
                      className={`rounded-xl p-4 border ${
                        isMetroGap
                          ? 'bg-amber-400/8 border-amber-400/35'
                          : 'bg-[#161a22] border-[var(--line-subtle)]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <span className="text-sm font-bold text-white">{row.region}</span>
                        <span className="font-tabular text-sm font-bold text-white">
                          {row.value} / 100
                        </span>
                      </div>

                      <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full ${
                            isBastion
                              ? 'bg-[var(--methanol-cyan)]'
                              : isMetroGap
                                ? 'bg-amber-400'
                                : 'bg-slate-500'
                          }`}
                          style={{ width: `${Math.max(4, Math.min(100, row.value))}%` }}
                        />
                      </div>

                      <div className="flex items-baseline justify-between gap-3 text-xs text-[var(--text-dust)]">
                        <span className="line-clamp-1">{row.commercialPotentialNote}</span>
                        <span className="font-tabular shrink-0 text-white/80">
                          {row.populationMln.toFixed(2).replace('.', ',')} mln
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-dust)]">
                {activeTrends.seriesNames.map((sName, idx) => (
                  <span key={sName} className="inline-flex items-center gap-2">
                    <span
                      className={`w-3 h-3 rounded-xs inline-block ${
                        idx === 0
                          ? 'bg-[var(--methanol-cyan)]'
                          : idx === 1
                            ? 'bg-amber-400'
                            : 'bg-[var(--track-green)]'
                      }`}
                    />
                    <span className="text-white">{sName}</span>
                  </span>
                ))}
              </div>

              <div className="overflow-x-auto pb-2">
                <div
                  className="min-w-[680px] grid gap-2 items-end h-60 pt-6 px-3 rounded-xl bg-[#10141b] border border-[var(--line-subtle)]"
                  style={{
                    gridTemplateColumns: `repeat(${activeTrends.timelineRows.length}, minmax(38px, 1fr))`,
                  }}
                >
                  {activeTrends.timelineRows.map((pt) => (
                    <div
                      key={pt.period}
                      className="h-full flex flex-col justify-end items-center gap-1.5"
                      title={pt.editorialNote ?? pt.period}
                    >
                      <div className="w-full flex items-end justify-center gap-1 h-44">
                        {activeTrends.seriesNames.slice(0, 3).map((sName, idx) => {
                          const v = pt.seriesValues[sName] ?? 0
                          const hPct = Math.max(4, Math.round((v / maxTimelineVal) * 100))
                          return (
                            <div
                              key={sName}
                              className={`flex-1 max-w-[16px] rounded-t transition-all duration-300 ${
                                idx === 0
                                  ? 'bg-[var(--methanol-cyan)]'
                                  : idx === 1
                                    ? 'bg-amber-400'
                                    : 'bg-[var(--track-green)]'
                              }`}
                              style={{ height: `${hPct}%` }}
                              title={`${sName}: ${v}`}
                            />
                          )
                        })}
                      </div>
                      <span className="text-[10px] font-tabular text-[var(--text-dust)] truncate max-w-full">
                        {pt.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stars & Clubs Search Habits */}
      <section className="shale-card rounded-2xl p-6 lg:p-7 space-y-5">
        <div>
          <h3 className="font-display font-bold uppercase text-2xl text-white tracking-wide">
            Gwiazdy i kluby w wyszukiwarce (211 haseł)
          </h3>
          <p className="text-xs text-[var(--text-dust)] mt-0.5">
            O co pytają ludzie przy nazwiskach mistrzów i gdzie piłka nożna podbiera ruch nazwom klubów.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STARS_AND_CLUBS_AUDIT.map((card) => (
            <article
              key={card.id}
              className="shale-subcard rounded-xl p-5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <h4 className="font-display font-bold uppercase text-xl text-amber-400 tracking-wide">
                  {card.name}
                </h4>
                <p className="text-xs text-[var(--text-dust)] leading-relaxed">
                  {card.strategicDiagnosis}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {card.realGoogleSample.map((q) => (
                    <span
                      key={q}
                      className="text-[11px] font-tabular px-2 py-0.5 rounded bg-black/40 text-white"
                    >
                      {q}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2.5 border-t border-[var(--line-subtle)] text-xs text-[var(--text-chalk)]">
                {card.monetizationMove}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
