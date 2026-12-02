import { useMemo, useState } from 'react'
import { ExternalLink, Search } from 'lucide-react'
import {
  ALL_JARGON_WALL_PHRASES,
  HERMETIC_SUPPLY_SHOWCASE,
  JARGON_CLUSTERS,
  generateTransformationForPhrase,
  type JargonClusterId,
  type RealIntentPhrase,
} from '../data/jargonWallEngine'
import { SCORED_YOUTUBE_VIDEOS } from '../data/semanticAudit'
import { YoutubeThumbnailPreview } from './SpeedwayGraphics'
import { formatDurationPl, formatPlNumber } from '../utils/formatters'

export function TabJargonWall() {
  const [selectedCluster, setSelectedCluster] = useState<JargonClusterId>('all')
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [selectedPhraseId, setSelectedPhraseId] = useState<string>(
    ALL_JARGON_WALL_PHRASES[0].id
  )
  const [supplySortMode, setSupplySortMode] = useState<
    'hermetic' | 'views_asc' | 'views_desc'
  >('hermetic')

  const featuredPhrases = useMemo(
    () => ALL_JARGON_WALL_PHRASES.filter((p) => p.isFeatured),
    []
  )

  const filteredPhrases = useMemo(() => {
    const q = searchFilter.trim().toLowerCase()
    return ALL_JARGON_WALL_PHRASES.filter((item) => {
      if (selectedCluster !== 'all' && item.cluster !== selectedCluster) return false
      if (q && !item.phrase.toLowerCase().includes(q)) return false
      return true
    })
  }, [selectedCluster, searchFilter])

  const activePhrase: RealIntentPhrase = useMemo(() => {
    return (
      ALL_JARGON_WALL_PHRASES.find((p) => p.id === selectedPhraseId) ??
      filteredPhrases[0] ??
      ALL_JARGON_WALL_PHRASES[0]
    )
  }, [selectedPhraseId, filteredPhrases])

  const blueprint = useMemo(
    () => generateTransformationForPhrase(activePhrase),
    [activePhrase]
  )

  const activeClusterMeta =
    JARGON_CLUSTERS.find((c) => c.id === selectedCluster) ?? JARGON_CLUSTERS[0]

  const sortedSupplySample = useMemo(() => {
    const pool = [...SCORED_YOUTUBE_VIDEOS]
    if (supplySortMode === 'hermetic') {
      return pool.sort((a, b) => b.hermeticityScore - a.hermeticityScore).slice(0, 12)
    }
    if (supplySortMode === 'views_asc') {
      return pool
        .filter((v) => v.views > 0)
        .sort((a, b) => a.views - b.views)
        .slice(0, 12)
    }
    return pool.sort((a, b) => b.views - a.views).slice(0, 12)
  }, [supplySortMode])

  return (
    <div className="space-y-8 animate-tab-enter" id="panel-jargon-wall">
      {/* Header + Clean Hermeticity Meter */}
      <section className="shale-card rounded-2xl p-6 lg:p-7 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-wide">
              Ludzie zadają proste pytania — żużlowy YouTube odpowiada szyfrem
            </h2>
            <p className="text-sm text-[var(--text-dust)] leading-relaxed">
              Po lewej masz 113 prawdziwych pytań z Google i YouTube o brak hamulców, ceny silników,
              zasady i turniej w Warszawie. Kliknij dowolne hasło, żeby zobaczyć gotowy pomysł na nowy
              tytuł, miniaturę i pierwsze 45 sekund filmu.
            </p>
          </div>

          <div className="lg:col-span-4 shale-subcard rounded-xl p-5 space-y-2.5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-[var(--text-dust)]">
                Indeks Hermetyczności Tytułów
              </span>
              <span className="font-display font-extrabold text-3xl text-[var(--helmet-red)]">
                {activeClusterMeta.hermeticityScore}
                <span className="text-base text-[var(--text-muted)]"> / 100</span>
              </span>
            </div>
            <div className="w-full h-2.5 bg-black/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--helmet-red)] rounded-full transition-all duration-300"
                style={{ width: `${activeClusterMeta.hermeticityScore}%` }}
              />
            </div>
            <p className="text-xs text-[var(--text-dust)]">
              Im wyższy wynik, tym trudniej przyciągnąć widza z Warszawy czy Krakowa.
            </p>
          </div>
        </div>

        {/* Clean Quick-Select Phrases */}
        <div className="pt-5 border-t border-[var(--line-subtle)] flex flex-wrap gap-2">
          {featuredPhrases.map((fp) => {
            const active = fp.id === activePhrase.id
            return (
              <button
                key={fp.id}
                id={`featured-phrase-${fp.id}`}
                type="button"
                onClick={() => setSelectedPhraseId(fp.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-tabular transition cursor-pointer border ${
                  active
                    ? 'bg-amber-400 text-slate-950 font-bold border-amber-400'
                    : 'bg-[#161a21] text-white border-[var(--line-subtle)] hover:border-white/30'
                }`}
              >
                „{fp.phrase}”
              </button>
            )
          })}
        </div>
      </section>

      {/* Main Split: Left = 113 Real Phrases | Right = Visual Transformation */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 4 cols */}
        <section className="xl:col-span-4 shale-card rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-[var(--line-subtle)] space-y-3 bg-[#10141a]">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display font-bold uppercase text-lg text-white tracking-wide">
                Hasła z wyszukiwarki ({filteredPhrases.length})
              </h3>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="jargon-phrase-search"
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Szukaj hasła (np. silnik, lewo, narodowy)..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-[#181d26] text-white border border-[var(--line-subtle)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {JARGON_CLUSTERS.map((cl) => (
                <button
                  key={cl.id}
                  id={`cluster-filter-${cl.id}`}
                  type="button"
                  onClick={() => setSelectedCluster(cl.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                    selectedCluster === cl.id
                      ? 'bg-white text-slate-950 font-semibold'
                      : 'bg-[#181d26] text-[var(--text-dust)] hover:text-white'
                  }`}
                >
                  {cl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[640px] overflow-y-auto divide-y divide-[var(--line-subtle)]">
            {filteredPhrases.map((item) => {
              const isSelected = item.id === activePhrase.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPhraseId(item.id)}
                  className={`w-full text-left px-4 py-3 transition cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-amber-400/15 border-l-2 border-l-amber-400'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`text-xs font-tabular truncate ${
                      isSelected ? 'text-amber-300 font-bold' : 'text-white'
                    }`}
                  >
                    „{item.phrase}”
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                    {item.source}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Right 8 cols: Transformation Output */}
        <section
          id="transformation-generator-output"
          className="xl:col-span-8 space-y-5"
          aria-live="polite"
        >
          {/* Active Query Banner */}
          <div className="shale-card rounded-2xl p-6">
            <h3 className="font-display font-extrabold text-3xl text-amber-400 tracking-wide">
              „{blueprint.phraseObj.phrase}”
            </h3>
            <p className="text-sm text-[var(--text-dust)] mt-1.5 leading-relaxed">
              {blueprint.plainContext}
            </p>
          </div>

          {/* (A) How Clubs / YT do it today */}
          <article className="shale-card rounded-2xl p-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display font-bold uppercase text-xl text-[var(--helmet-red)] tracking-wide">
                1. Jak robią to dziś na YouTube (błąd)
              </h4>
              <span className="text-xs font-tabular text-[var(--text-dust)]">
                Hermetyczność tytułu: {blueprint.todayMistake.matchedVideo.hermeticityScore}/100
              </span>
            </div>

            <div className="shale-subcard rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <a
                href={`https://www.youtube.com/watch?v=${blueprint.todayMistake.matchedVideo.id}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold text-white hover:text-amber-300 inline-flex items-center gap-1.5"
              >
                <span>„{blueprint.todayMistake.matchedVideo.title}”</span>
                <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
              </a>
              <span className="text-xs font-tabular text-[var(--text-dust)] shrink-0">
                {formatPlNumber(blueprint.todayMistake.matchedVideo.views)} wyśw. •{' '}
                {formatDurationPl(blueprint.todayMistake.matchedVideo.duration_s)}
              </span>
            </div>

            <p className="text-sm text-[var(--text-dust)] leading-relaxed">
              {blueprint.todayMistake.whyItFails}
            </p>
          </article>

          {/* (B) Visual Thumbnail + New Title + 45s Opener */}
          <article className="shale-card rounded-2xl p-6 space-y-6">
            <h4 className="font-display font-bold uppercase text-xl text-[var(--track-green)] tracking-wide">
              2. Jak pokazać to ludziom z dużych miast i młodym widzom
            </h4>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Visual 16:9 Speedway Thumbnail Preview */}
              <div className="lg:col-span-6">
                <YoutubeThumbnailPreview
                  imageSrc={blueprint.betterVersion.thumbnailImage}
                  overlayHeadline={blueprint.betterVersion.overlayText}
                  durationBadge={blueprint.betterVersion.durationBadge}
                  videoTitle={blueprint.betterVersion.newTitle}
                />
              </div>

              {/* Shorts title + 45s Hook */}
              <div className="lg:col-span-6 space-y-3">
                <div className="shale-subcard rounded-xl p-4">
                  <div className="text-xs text-[var(--text-dust)] mb-1">
                    Tytuł pod krótki pionowy film (Shorts / TikTok):
                  </div>
                  <p className="text-sm font-bold text-white leading-snug">
                    „{blueprint.betterVersion.shortsTitle}”
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[var(--text-dust)]">
                    Pierwsze 45 sekund filmu (żeby widz nie uciekł):
                  </div>
                  <div className="shale-subcard rounded-xl p-3.5 space-y-2.5 text-xs">
                    <div>
                      <span className="font-tabular font-bold text-amber-400 mr-2">00–08 s</span>
                      <span className="text-[var(--text-chalk)]">
                        {blueprint.betterVersion.hook45s.sec0to8}
                      </span>
                    </div>
                    <div className="border-t border-[var(--line-subtle)] pt-2.5">
                      <span className="font-tabular font-bold text-[var(--methanol-cyan)] mr-2">
                        08–25 s
                      </span>
                      <span className="text-[var(--text-chalk)]">
                        {blueprint.betterVersion.hook45s.sec8to25}
                      </span>
                    </div>
                    <div className="border-t border-[var(--line-subtle)] pt-2.5">
                      <span className="font-tabular font-bold text-[var(--track-green)] mr-2">
                        25–45 s
                      </span>
                      <span className="text-[var(--text-chalk)]">
                        {blueprint.betterVersion.hook45s.sec25to45}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* (C) Sponsor Category */}
          <article className="shale-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-display font-bold uppercase text-xl text-amber-400 tracking-wide">
                3. Którego sponsora można pod to podpiąć: {blueprint.brandIdea.category}
              </h4>
              <p className="text-sm text-[var(--text-dust)]">
                {blueprint.brandIdea.howToShowIt}
              </p>
            </div>
          </article>
        </section>
      </div>

      {/* Real YouTube Titles Comparison Table */}
      <section className="shale-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-[var(--line-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-display font-bold uppercase text-2xl text-white tracking-wide">
              Prawdziwe tytuły żużlowych filmów na polskim YouTube
            </h3>
            <p className="text-xs text-[var(--text-dust)] mt-0.5">
              Porównaj tytuły zamknięte na nowych odbiorców z hitami, które nabiły setki tysięcy wyświetleń.
            </p>
          </div>
          <div className="inline-flex rounded-xl p-1 bg-[#0e1116] border border-[var(--line-subtle)] gap-1">
            {(
              [
                { id: 'hermetic', label: 'Najtrudniejszy język' },
                { id: 'views_asc', label: 'Najmniej wyświetleń' },
                { id: 'views_desc', label: 'Największe hity' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSupplySortMode(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  supplySortMode === opt.id
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-[var(--text-dust)] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#0f1318] text-[var(--text-dust)] border-b border-[var(--line-subtle)]">
                <th className="py-3 px-4 font-semibold">Tytuł filmu na YouTube</th>
                <th className="py-3 px-4 font-semibold">Kanał</th>
                <th className="py-3 px-4 font-semibold text-right">Wyświetlenia</th>
                <th className="py-3 px-4 font-semibold text-right">Hermetyczność</th>
                <th className="py-3 px-4 font-semibold">Dlaczego tak wypada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line-subtle)]">
              {(supplySortMode === 'hermetic'
                ? HERMETIC_SUPPLY_SHOWCASE
                : sortedSupplySample
              ).map((vid) => (
                <tr key={vid.id} className="hover:bg-white/5 transition">
                  <td className="py-3 px-4 font-semibold text-white max-w-md">
                    <a
                      href={`https://www.youtube.com/watch?v=${vid.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-amber-300 inline-flex items-center gap-1.5"
                    >
                      <span>{vid.title}</span>
                      <ExternalLink className="w-3 h-3 text-[var(--text-muted)] shrink-0" />
                    </a>
                  </td>
                  <td className="py-3 px-4 text-[var(--text-dust)] whitespace-nowrap">
                    {vid.channel.trim()}
                  </td>
                  <td className="py-3 px-4 text-right font-tabular font-bold text-white whitespace-nowrap">
                    {formatPlNumber(vid.views)}
                  </td>
                  <td className="py-3 px-4 text-right font-tabular whitespace-nowrap">
                    <span
                      className={
                        vid.hermeticityScore >= 68
                          ? 'text-[var(--helmet-red)] font-bold'
                          : vid.hermeticityScore >= 42
                            ? 'text-amber-400 font-bold'
                            : 'text-[var(--track-green)] font-bold'
                      }
                    >
                      {vid.hermeticityScore}/100
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[var(--text-dust)] max-w-xs">
                    {vid.hermeticityReasons[0]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
