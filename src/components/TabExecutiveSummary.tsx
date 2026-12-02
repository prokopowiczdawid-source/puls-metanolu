import { useState } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import {
  CATEGORY_GAP_AUDITS,
  EXECUTIVE_SUMMARY_METRICS,
  FORMAT_BENCHMARKS,
  WEIRD_SEARCH_FINDINGS,
  type FormatBenchmark,
} from '../data/semanticAudit'
import { SpeedwayHelmetSvg } from './SpeedwayGraphics'
import { formatDurationPl, formatPlDecimal, formatPlNumber } from '../utils/formatters'

type ChartMetricMode = 'avgViews' | 'medianViews' | 'totalViews'

interface TabExecutiveSummaryProps {
  onNavigateTab: (tabId: 'summary' | 'jargon' | 'tractor' | 'calendar') => void
}

export function TabExecutiveSummary({ onNavigateTab }: TabExecutiveSummaryProps) {
  const [selectedFormatKey, setSelectedFormatKey] = useState<string>(
    FORMAT_BENCHMARKS[0].formatKey
  )
  const [chartMetric, setChartMetric] = useState<ChartMetricMode>('avgViews')

  const activeFormat: FormatBenchmark =
    FORMAT_BENCHMARKS.find((f) => f.formatKey === selectedFormatKey) ??
    FORMAT_BENCHMARKS[0]

  const maxChartValue = Math.max(
    ...FORMAT_BENCHMARKS.map((f) => {
      if (chartMetric === 'avgViews') return f.avgViews
      if (chartMetric === 'medianViews') return f.medianViews
      return f.totalViews
    })
  )

  const barColor = (tone: FormatBenchmark['tone']) => {
    switch (tone) {
      case 'green':
        return 'bg-[var(--track-green)]'
      case 'cyan':
        return 'bg-[var(--methanol-cyan)]'
      case 'amber':
        return 'bg-[var(--spark-amber)]'
      case 'red':
        return 'bg-[var(--helmet-red)]'
    }
  }

  return (
    <div className="space-y-8 animate-tab-enter" id="panel-executive-summary">
      {/* 4 Big Speedway Scoreboard KPI Cards */}
      <section
        aria-label="Najważniejsze liczby"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <article id="kpi-card-intents" className="shale-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--text-dust)]">
              O co pytają Polacy
            </span>
            <SpeedwayHelmetSvg color="red" size={22} />
          </div>
          <div className="my-4">
            <div className="font-display font-extrabold text-5xl text-white leading-none">
              {formatPlNumber(EXECUTIVE_SUMMARY_METRICS.totalMappedIntents)}
            </div>
            <p className="text-sm text-[var(--text-dust)] mt-2">
              prawdziwych haseł z Google i YouTube
            </p>
          </div>
          <div className="pt-3 border-t border-[var(--line-subtle)] text-xs text-[var(--text-dust)] flex justify-between font-tabular">
            <span>{EXECUTIVE_SUMMARY_METRICS.uniqueGoogleIntents} fraz Google</span>
            <span>{EXECUTIVE_SUMMARY_METRICS.uniqueYoutubeIntents} fraz YT</span>
          </div>
        </article>

        <article id="kpi-card-formats" className="shale-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--text-dust)]">
              Shortsy wygrywają zasięg
            </span>
            <SpeedwayHelmetSvg color="blue" size={22} />
          </div>
          <div className="my-4">
            <div className="font-display font-extrabold text-5xl text-[var(--track-green)] leading-none">
              {formatPlDecimal(EXECUTIVE_SUMMARY_METRICS.shortsVsMagazynMultiplier)}×
            </div>
            <p className="text-sm text-[var(--text-dust)] mt-2">
              więcej wyświetleń niż długi magazyn
            </p>
          </div>
          <div className="pt-3 border-t border-[var(--line-subtle)] text-xs text-[var(--text-dust)] flex justify-between font-tabular">
            <span>Śr. 485 265 wyśw.</span>
            <span className="text-amber-400">tylko 3 filmy w bazie!</span>
          </div>
        </article>

        <article id="kpi-card-metropolises" className="shale-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--text-dust)]">
              Pytania od nowych widzów
            </span>
            <SpeedwayHelmetSvg color="white" size={22} />
          </div>
          <div className="my-4">
            <div className="font-display font-extrabold text-5xl text-white leading-none">
              {EXECUTIVE_SUMMARY_METRICS.metroEntryIntentsTotal}
            </div>
            <p className="text-sm text-[var(--text-dust)] mt-2">
              w tym {EXECUTIVE_SUMMARY_METRICS.metroWarsawIntentsCount} o samą Warszawę i Narodowy
            </p>
          </div>
          <div className="pt-3 border-t border-[var(--line-subtle)] text-xs text-[var(--text-dust)] flex justify-between font-tabular">
            <span>Śr. klipu z Narodowego:</span>
            <span className="text-[var(--helmet-red)]">
              tylko {formatPlNumber(EXECUTIVE_SUMMARY_METRICS.eventNarodowyAvgViews)} wyśw.
            </span>
          </div>
        </article>

        <article id="kpi-card-tractor" className="shale-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--text-dust)]">
              Równanie toru w meczu
            </span>
            <SpeedwayHelmetSvg color="yellow" size={22} />
          </div>
          <div className="my-4">
            <div className="font-display font-extrabold text-5xl text-amber-400 leading-none">
              4 przerwy
            </div>
            <p className="text-sm text-[var(--text-dust)] mt-2">
              po 4., 7., 10. i 13. biegu — czas na telefon
            </p>
          </div>
          <div className="pt-3 border-t border-[var(--line-subtle)] text-xs text-[var(--text-dust)] flex justify-between font-tabular">
            <span>15 min czystej jazdy</span>
            <span>{EXECUTIVE_SUMMARY_METRICS.liveTractorIntentsTotal} hasła live</span>
          </div>
        </article>
      </section>

      {/* Format Comparison Section */}
      <section className="shale-card rounded-2xl overflow-hidden">
        <div className="p-6 lg:p-7 border-b border-[var(--line-subtle)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-wide">
              Które formaty wideo naprawdę oglądają ludzie?
            </h2>
            <p className="text-sm text-[var(--text-dust)] mt-1">
              Porównanie 94 polskich filmów żużlowych ({formatPlNumber(EXECUTIVE_SUMMARY_METRICS.totalAnalyzedViews)} wyświetleń). Kliknij wiersz, żeby zobaczyć przykłady i wskazówki.
            </p>
          </div>

          <div
            className="inline-flex rounded-xl p-1 bg-[#0e1116] border border-[var(--line-subtle)] gap-1 self-start"
            role="group"
            aria-label="Wybierz sposób liczenia wyświetleń"
          >
            {(
              [
                { id: 'avgViews', label: 'Średnia na film' },
                { id: 'medianViews', label: 'Mediana' },
                { id: 'totalViews', label: 'Suma wyświetleń' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                id={`format-metric-${btn.id}`}
                type="button"
                onClick={() => setChartMetric(btn.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  chartMetric === btn.id
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-[var(--text-dust)] hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 divide-y xl:divide-y-0 xl:divide-x divide-[var(--line-subtle)]">
          {/* Left 7 cols: Visual Bars + Clean Table */}
          <div className="xl:col-span-7 p-6 lg:p-7 space-y-6">
            <div className="space-y-3">
              {FORMAT_BENCHMARKS.map((fmt) => {
                const isSelected = fmt.formatKey === activeFormat.formatKey
                const val =
                  chartMetric === 'avgViews'
                    ? fmt.avgViews
                    : chartMetric === 'medianViews'
                      ? fmt.medianViews
                      : fmt.totalViews
                const widthPct = Math.max(5, Math.round((val / maxChartValue) * 100))

                return (
                  <button
                    key={fmt.formatKey}
                    id={`format-row-${fmt.formatKey.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`}
                    type="button"
                    onClick={() => setSelectedFormatKey(fmt.formatKey)}
                    className={`w-full text-left rounded-xl p-4 transition border cursor-pointer ${
                      isSelected
                        ? 'bg-[#202733] border-amber-400/60'
                        : 'bg-[#161a21] border-[var(--line-subtle)] hover:bg-[#1b212a]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2.5">
                      <span className="font-bold text-base text-white">{fmt.shortName}</span>
                      <span className="font-tabular text-sm font-bold text-white">
                        {formatPlNumber(val)} wyśw.
                      </span>
                    </div>

                    <div className="w-full h-2.5 bg-black/45 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barColor(
                          fmt.tone
                        )}`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>

                    <div className="mt-2.5 flex flex-wrap justify-between gap-2 text-xs text-[var(--text-dust)] font-tabular">
                      <span>{fmt.count} filmów w bazie ({fmt.supplySharePct}% wszystkich)</span>
                      <span>{fmt.viewsSharePct}% całego ruchu na YT</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--line-subtle)]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0f1318] text-[var(--text-dust)] border-b border-[var(--line-subtle)]">
                    <th className="py-3 px-4 font-semibold">Format</th>
                    <th className="py-3 px-4 font-semibold text-right">Liczba filmów</th>
                    <th className="py-3 px-4 font-semibold text-right">Średnia</th>
                    <th className="py-3 px-4 font-semibold text-right">Mediana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line-subtle)] font-tabular">
                  {FORMAT_BENCHMARKS.map((fmt) => (
                    <tr
                      key={fmt.formatKey}
                      onClick={() => setSelectedFormatKey(fmt.formatKey)}
                      className={`cursor-pointer transition ${
                        fmt.formatKey === activeFormat.formatKey
                          ? 'bg-amber-400/10 text-white'
                          : 'text-[var(--text-dust)] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <td className="py-3 px-4 font-sans font-semibold text-white">
                        {fmt.shortName}
                      </td>
                      <td className="py-3 px-4 text-right">{fmt.count}</td>
                      <td className="py-3 px-4 text-right font-bold text-white">
                        {formatPlNumber(fmt.avgViews)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {formatPlNumber(fmt.medianViews)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right 5 cols: Simple, Direct Editorial Advice + Real Videos */}
          <div className="xl:col-span-5 p-6 lg:p-7 bg-[#11151b] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-bold uppercase text-2xl text-amber-400 tracking-wide">
                  Co publikować i jak nazywać: {activeFormat.shortName}
                </h3>
                <p className="text-sm text-[var(--text-chalk)] leading-relaxed mt-2">
                  {activeFormat.whatToPublish}
                </p>
              </div>

              <p className="text-sm text-[var(--text-dust)] leading-relaxed border-l-2 border-amber-400 pl-3.5">
                {activeFormat.namingTip}
              </p>

              <div className="space-y-2 text-xs">
                <div className="shale-subcard rounded-xl p-3.5">
                  <div className="text-[var(--helmet-red)] font-semibold mb-1">
                    Słaby tytuł dziś:
                  </div>
                  <div className="text-white">{activeFormat.exampleBadTitle}</div>
                </div>
                <div className="shale-subcard rounded-xl p-3.5">
                  <div className="text-[var(--track-green)] font-semibold mb-1">
                    Dobry tytuł:
                  </div>
                  <div className="text-white font-medium">{activeFormat.exampleGoodTitle}</div>
                </div>
              </div>

              <div className="text-xs text-[var(--text-dust)]">
                <strong className="text-white">Naturalni partnerzy:</strong> {activeFormat.brandFit}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[var(--line-subtle)]">
              <div className="text-xs font-semibold text-[var(--text-dust)]">
                Najpopularniejsze filmy w tym formacie:
              </div>
              <div className="space-y-2">
                {activeFormat.topVideos.map((vid) => (
                  <a
                    key={vid.id}
                    href={`https://www.youtube.com/watch?v=${vid.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block shale-subcard rounded-xl p-3 hover:border-amber-400/50 transition group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-white group-hover:text-amber-300 line-clamp-1">
                        {vid.title}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 mt-0.5" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-dust)] mt-1 font-tabular">
                      <span>{vid.channel.trim()}</span>
                      <span>
                        <strong className="text-white">{formatPlNumber(vid.views)} wyśw.</strong> •{' '}
                        {formatDurationPl(vid.duration_s)}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Split: Where views leak + Surprising Findings & Visual CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 shale-card rounded-2xl p-6 lg:p-7">
          <h2 className="font-display font-bold uppercase text-2xl text-white tracking-wide mb-1">
            Tematy żużlowe na YouTube — gdzie są wyświetlenia, a gdzie cisza
          </h2>
          <p className="text-sm text-[var(--text-dust)] mb-5">
            Zestawienie realnych kategorii z badanej bazy 94 filmów.
          </p>

          <div className="divide-y divide-[var(--line-subtle)]">
            {CATEGORY_GAP_AUDITS.map((cat) => (
              <div key={cat.categoryKey} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">{cat.polishName}</h3>
                  <span className="text-xs font-tabular text-amber-400 font-semibold">
                    śr. {formatPlNumber(cat.avgViews)} wyśw. / film
                  </span>
                </div>
                <p className="text-xs text-[var(--text-dust)] leading-relaxed mt-1">
                  {cat.plainSummary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="shale-card rounded-2xl p-6 lg:p-7 space-y-4">
            <h2 className="font-display font-bold uppercase text-2xl text-white tracking-wide">
              Cztery absurdy z wyników wyszukiwania
            </h2>
            <div className="space-y-3">
              {WEIRD_SEARCH_FINDINGS.map((item) => (
                <div key={item.id} className="shale-subcard rounded-xl p-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-bold text-white">{item.headline}</h3>
                    <span className="font-tabular text-xs text-amber-400 shrink-0 font-semibold">
                      {item.statText}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-dust)] leading-relaxed">{item.subtext}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Speedway Card linking to Tab 2 */}
          <div className="relative rounded-2xl overflow-hidden border border-[var(--line-strong)] min-h-[175px] flex items-end p-6">
            <img
              src="./images/warsaw-stadium.jpg"
              alt="Stadion żużlowy pod zamkniętym dachem"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
            <div className="relative z-10 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display font-bold uppercase text-2xl text-white leading-tight">
                  Zobacz, jak zamienić żargon w klikalne wideo
                </h3>
                <p className="text-xs text-[var(--text-dust)] mt-1">
                  113 pytań z Google przełożonych na nowe tytuły i miniatury.
                </p>
              </div>
              <button
                id="cta-goto-jargon"
                type="button"
                onClick={() => onNavigateTab('jargon')}
                className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition cursor-pointer shrink-0 inline-flex items-center gap-1.5"
              >
                Przejdź do tytułów
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
