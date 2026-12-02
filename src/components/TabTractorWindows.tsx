import { useState } from 'react'
import { Smartphone, Tv } from 'lucide-react'
import {
  BROADCAST_120MIN_TIMELINE,
  TRACTOR_WINDOWS_SPECS,
  type BroadcastTimelineNode,
  type TractorWindowSpec,
} from '../data/tractorWindowsData'
import { SpeedwayTrackOvalSvg } from './SpeedwayGraphics'
import { formatPlNumber, formatPln } from '../utils/formatters'

const PACKAGE_SCALES = [
  { id: 'single', label: '1 mecz (test)', matches: 1 },
  { id: 'club14', label: '14 meczów jednego klubu', matches: 14 },
  { id: 'regular56', label: '56 meczów rundy', matches: 56 },
  { id: 'full70', label: '70 meczów (cały sezon)', matches: 70 },
] as const

export function TabTractorWindows() {
  const [selectedWindowNum, setSelectedWindowNum] = useState<1 | 2 | 3 | 4>(2)
  const [inspectedHeat, setInspectedHeat] = useState<BroadcastTimelineNode | null>(
    null
  )

  const [broadcastReach, setBroadcastReach] = useState<number>(260000)
  const [secondScreenSharePct, setSecondScreenSharePct] = useState<number>(22)
  const [conversionRatePct, setConversionRatePct] = useState<number>(16)
  const [packageScaleId, setPackageScaleId] = useState<string>('club14')

  const activeWindow: TractorWindowSpec =
    TRACTOR_WINDOWS_SPECS.find((w) => w.windowNumber === selectedWindowNum) ??
    TRACTOR_WINDOWS_SPECS[1]

  const activeScale =
    PACKAGE_SCALES.find((s) => s.id === packageScaleId) ?? PACKAGE_SCALES[1]

  const secondScreenUsersPerWindow = Math.round(
    broadcastReach * (secondScreenSharePct / 100)
  )
  const engagedUsersActiveWindow = Math.round(
    secondScreenUsersPerWindow *
      (conversionRatePct / 100) *
      activeWindow.conversionMultiplier
  )

  const totalSecondScreenViewsMatch = secondScreenUsersPerWindow * 4
  const totalInteractiveConversionsMatch = Math.round(
    totalSecondScreenViewsMatch * (conversionRatePct / 100) * 1.17
  )

  const totalRevenuePerMatchPln = Math.round(
    (totalSecondScreenViewsMatch / 1000) * 145 +
      totalInteractiveConversionsMatch * 3.2
  )
  const totalPackageRevenuePln = totalRevenuePerMatchPln * activeScale.matches

  const handleTimelineNodeClick = (node: BroadcastTimelineNode) => {
    if (node.type === 'tractor_window' && node.tractorWindowId) {
      setSelectedWindowNum(node.tractorWindowId as 1 | 2 | 3 | 4)
      setInspectedHeat(null)
    } else {
      setInspectedHeat(node)
      if (node.number <= 4) setSelectedWindowNum(1)
      else if (node.number <= 7) setSelectedWindowNum(2)
      else if (node.number <= 10) setSelectedWindowNum(3)
      else setSelectedWindowNum(4)
    }
  }

  return (
    <div className="space-y-8 animate-tab-enter" id="panel-tractor-windows">
      {/* Top Speedway Track Visual + Tractor Photo Split */}
      <section className="shale-card rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 6 cols: Tractor Stadium Photography + Plain Story */}
          <div className="lg:col-span-6 relative min-h-[290px] flex items-end p-6 lg:p-8">
            <img
              src="./images/tractor-oval.jpg"
              alt="Dwa ciągniki równające czarny tor żużlowy pod jupiterami"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e12] via-[#0c0e12]/65 to-transparent" />
            <div className="relative z-10 space-y-2.5">
              <h2 className="font-display font-extrabold italic uppercase text-3xl sm:text-4xl text-white leading-none">
                15 minut ścigania. 105 minut na drugi ekran.
              </h2>
              <p className="text-sm text-[var(--text-chalk)] leading-relaxed max-w-xl">
                Cały mecz w telewizji trwa dwie godziny, ale piętnaście biegów to łącznie kwadrans
                jazdy. Największy skok ruchu w telefonach wybucha cztery razy w meczu — dokładnie
                wtedy, gdy na tor wyjeżdżają traktory (po 4., 7., 10. i 13. biegu).
              </p>
            </div>
          </div>

          {/* Right 6 cols: Interactive SVG Speedway Oval */}
          <div className="lg:col-span-6 p-6 bg-[#10141b] border-t lg:border-t-0 lg:border-l border-[var(--line-subtle)] flex flex-col justify-center">
            <SpeedwayTrackOvalSvg
              selectedWindowNum={selectedWindowNum}
              onSelectWindow={(win) => {
                setSelectedWindowNum(win)
                setInspectedHeat(null)
              }}
              isHeatPreview={Boolean(inspectedHeat)}
              activeLabel={
                inspectedHeat
                  ? `${inspectedHeat.label} (${inspectedHeat.minuteStart}’ meczu)`
                  : `Okno Traktora #${selectedWindowNum} (po ${activeWindow.afterHeat}. biegu)`
              }
            />
          </div>
        </div>

        {/* 120-Minute 15 Heats + 4 Breaks Strip */}
        <div className="p-5 lg:p-6 border-t border-[var(--line-subtle)] bg-[#0e1117] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-dust)]">
            <span>Pełna oś 120 minut meczu — kliknij przerwę lub pojedynczy bieg:</span>
            <span className="font-tabular">
              B1–B15 (~60 s jazdy) • 4 równania toru (~9 min)
            </span>
          </div>

          <div className="overflow-x-auto pb-1">
            <div
              className="min-w-[920px] grid gap-1.5 items-stretch"
              style={{ gridTemplateColumns: 'repeat(23, minmax(0, 1fr))' }}
            >
              {BROADCAST_120MIN_TIMELINE.map((node) => {
                const isTractor = node.type === 'tractor_window'
                const isSelectedTractor =
                  isTractor && node.tractorWindowId === selectedWindowNum
                const isSelectedHeat = inspectedHeat?.id === node.id

                if (isTractor) {
                  return (
                    <button
                      key={node.id}
                      id={`timeline-${node.id}`}
                      type="button"
                      onClick={() => handleTimelineNodeClick(node)}
                      className={`col-span-2 rounded-xl p-2.5 text-left transition cursor-pointer border flex flex-col justify-between ${
                        isSelectedTractor
                          ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                          : 'bg-amber-400/15 text-amber-300 border-amber-400/35 hover:bg-amber-400/25'
                      }`}
                    >
                      <span className="text-[10px] font-tabular">
                        {node.minuteStart}’–{node.minuteEnd}’
                      </span>
                      <span className="font-display font-extrabold uppercase text-sm leading-tight my-1">
                        OKNO #{node.tractorWindowId}
                      </span>
                      <span className="text-[10px] opacity-85">
                        po {node.tractorWindowId === 1 ? 4 : node.tractorWindowId === 2 ? 7 : node.tractorWindowId === 3 ? 10 : 13}. biegu
                      </span>
                    </button>
                  )
                }

                return (
                  <button
                    key={node.id}
                    id={`timeline-${node.id}`}
                    type="button"
                    onClick={() => handleTimelineNodeClick(node)}
                    title={`${node.label}: ${node.shortContext}`}
                    className={`col-span-1 rounded-xl p-2 text-center transition cursor-pointer border flex flex-col justify-between ${
                      isSelectedHeat
                        ? 'bg-white text-slate-950 border-white font-bold'
                        : 'bg-[#171c24] text-[var(--text-dust)] border-[var(--line-subtle)] hover:text-white hover:bg-[#1f2631]'
                    }`}
                  >
                    <span className="text-[10px] font-tabular opacity-75">
                      {node.minuteStart}’
                    </span>
                    <span className="font-display font-bold text-sm my-0.5 text-current">
                      B{node.number}
                    </span>
                    <span className="text-[9px] font-tabular opacity-65">60s</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 4 Direct Break Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {TRACTOR_WINDOWS_SPECS.map((w) => {
              const active = w.windowNumber === selectedWindowNum
              return (
                <button
                  key={w.id}
                  id={`select-tractor-window-${w.windowNumber}`}
                  type="button"
                  onClick={() => {
                    setSelectedWindowNum(w.windowNumber)
                    setInspectedHeat(null)
                  }}
                  className={`rounded-xl p-3.5 text-left transition cursor-pointer border ${
                    active
                      ? 'bg-[#1f2632] text-white border-amber-400'
                      : 'bg-[#141820] text-[var(--text-dust)] border-[var(--line-subtle)] hover:text-white'
                  }`}
                >
                  <div className="flex justify-between text-xs font-tabular">
                    <span className="text-amber-400 font-bold">
                      OKNO TRAKTORA #{w.windowNumber}
                    </span>
                    <span>po {w.afterHeat}. biegu</span>
                  </div>
                  <div className="text-xs font-semibold text-white mt-1 truncate">
                    {w.title.split(': ')[1]}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Split: Left = What happens on Phones + 30s Clip | Right = Simple Revenue Calculator */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section className="xl:col-span-7 space-y-6">
          <article className="shale-card rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-wide">
                {activeWindow.title}
              </h3>
              <p className="text-xs text-[var(--text-dust)] mt-0.5">
                {activeWindow.broadcastWindow} transmisji • {activeWindow.durationMinutes} minut równania nawierzchni
              </p>
            </div>

            {/* TV vs Phone Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="shale-subcard rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-dust)] inline-flex items-center gap-1.5">
                    <Tv className="w-3.5 h-3.5" /> Uwaga przed telewizorem
                  </span>
                  <span className="font-tabular font-bold text-[var(--helmet-red)]">
                    -{activeWindow.tvAttentionDropPct}%
                  </span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--text-muted)] rounded-full transition-all duration-300"
                    style={{ width: `${100 - activeWindow.tvAttentionDropPct}%` }}
                  />
                </div>
              </div>

              <div className="shale-subcard rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white inline-flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-[var(--track-green)]" /> Ruch w smartfonie
                  </span>
                  <span className="font-tabular font-bold text-[var(--track-green)]">
                    {activeWindow.smartphoneSpikePct}%
                  </span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--track-green)] rounded-full transition-all duration-300"
                    style={{ width: `${activeWindow.smartphoneSpikePct}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-sm text-[var(--text-dust)] leading-relaxed">
              {activeWindow.fanPsychology}
            </p>

            {/* Real Live Searches */}
            <div className="space-y-3 pt-4 border-t border-[var(--line-subtle)]">
              <div className="text-xs font-semibold text-white">
                Co kibice wpisują wtedy w telefon:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="shale-subcard rounded-xl p-3.5 space-y-2">
                  <div className="text-xs text-[var(--methanol-cyan)] font-semibold">
                    Google ({activeWindow.googleLivePhrases.length} haseł)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeWindow.googleLivePhrases.slice(0, 16).map((q) => (
                      <span
                        key={q}
                        className="text-[11px] font-tabular px-2 py-0.5 rounded bg-black/40 text-[var(--text-chalk)]"
                      >
                        {q}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shale-subcard rounded-xl p-3.5 space-y-2">
                  <div className="text-xs text-amber-400 font-semibold">
                    YouTube ({activeWindow.youtubeLivePhrases.length} haseł)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeWindow.youtubeLivePhrases.slice(0, 16).map((q) => (
                      <span
                        key={q}
                        className="text-[11px] font-tabular px-2 py-0.5 rounded bg-black/40 text-[var(--text-chalk)]"
                      >
                        {q}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[var(--helmet-red)] leading-relaxed pt-1">
                {activeWindow.semanticLeakWarning}
              </p>
            </div>
          </article>

          {/* 30-Second Clip Idea */}
          <article className="shale-card rounded-2xl p-6 space-y-4">
            <h3 className="font-display font-bold uppercase text-2xl text-amber-400 tracking-wide">
              Jaki 30-sekundowy klip odpalić w tej przerwie
            </h3>

            <p className="text-base font-bold text-white">
              „{activeWindow.microFormat30s.hookTitle}”
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="shale-subcard rounded-xl p-3.5 space-y-1">
                <div className="font-tabular font-bold text-amber-400">00–10 s</div>
                <p className="text-[var(--text-chalk)] leading-relaxed">
                  {activeWindow.microFormat30s.timeline0to10s}
                </p>
              </div>
              <div className="shale-subcard rounded-xl p-3.5 space-y-1">
                <div className="font-tabular font-bold text-[var(--methanol-cyan)]">10–22 s</div>
                <p className="text-[var(--text-chalk)] leading-relaxed">
                  {activeWindow.microFormat30s.timeline10to22s}
                </p>
              </div>
              <div className="shale-subcard rounded-xl p-3.5 space-y-1">
                <div className="font-tabular font-bold text-[var(--track-green)]">22–30 s</div>
                <p className="text-[var(--text-chalk)] leading-relaxed">
                  {activeWindow.microFormat30s.timeline22to30s}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--line-subtle)] text-xs text-[var(--text-dust)] space-y-1.5">
              <div>
                <strong className="text-white">Akcja dla widza:</strong>{' '}
                {activeWindow.microFormat30s.interactiveCta}
              </div>
              <div>
                <strong className="text-white">Dowód z YouTube:</strong>{' '}
                {activeWindow.microFormat30s.proofFromSupply}
              </div>
            </div>
          </article>
        </section>

        {/* Right 5 cols: Simplified Calculator */}
        <aside
          id="tractor-b2b-calculator"
          className="xl:col-span-5 shale-card rounded-2xl p-6 lg:p-7 space-y-6 xl:sticky xl:top-6"
        >
          <div>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-wide">
              Wycena Pakietu „Tractor-Break Sync”
            </h3>
            <p className="text-xs text-[var(--text-dust)] mt-1 leading-relaxed">
              Policz wartość reklamową czterech 30-sekundowych wrzutek puszczanych równolegle z wyjazdem ciągników.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-broadcast-reach" className="text-[var(--text-dust)]">
                  Widownia meczu (TV + online)
                </label>
                <span className="font-tabular font-bold text-white">
                  {formatPlNumber(broadcastReach)} osób
                </span>
              </div>
              <input
                id="slider-broadcast-reach"
                type="range"
                min={100000}
                max={450000}
                step={10000}
                value={broadcastReach}
                onChange={(e) => setBroadcastReach(Number(e.target.value))}
                className="speedway-slider"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-second-screen" className="text-[var(--text-dust)]">
                  Sięga po telefon w przerwie
                </label>
                <span className="font-tabular font-bold text-amber-400">
                  {secondScreenSharePct}% ({formatPlNumber(secondScreenUsersPerWindow)} os.)
                </span>
              </div>
              <input
                id="slider-second-screen"
                type="range"
                min={8}
                max={38}
                step={1}
                value={secondScreenSharePct}
                onChange={(e) => setSecondScreenSharePct(Number(e.target.value))}
                className="speedway-slider"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-conversion" className="text-[var(--text-dust)]">
                  Wchodzi w ankietę / kod QR
                </label>
                <span className="font-tabular font-bold text-[var(--track-green)]">
                  {conversionRatePct}%
                </span>
              </div>
              <input
                id="slider-conversion"
                type="range"
                min={5}
                max={32}
                step={1}
                value={conversionRatePct}
                onChange={(e) => setConversionRatePct(Number(e.target.value))}
                className="speedway-slider"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {PACKAGE_SCALES.map((sc) => (
                <button
                  key={sc.id}
                  id={`pkg-scale-${sc.id}`}
                  type="button"
                  onClick={() => setPackageScaleId(sc.id)}
                  className={`p-2.5 rounded-xl text-left text-xs transition cursor-pointer border ${
                    packageScaleId === sc.id
                      ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                      : 'bg-[#161a21] text-[var(--text-dust)] border-[var(--line-subtle)] hover:text-white'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-5 bg-[#0d1015] border border-[var(--line-strong)] space-y-4">
            <div>
              <div className="text-xs text-[var(--text-dust)]">
                Szacowany przychód ({activeScale.matches}{' '}
                {activeScale.matches === 1 ? 'mecz' : 'meczów'})
              </div>
              <div
                id="calculated-package-revenue"
                className="font-display font-extrabold text-4xl sm:text-5xl text-amber-400 mt-1 leading-none"
              >
                {formatPln(totalPackageRevenuePln)}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--line-subtle)] space-y-2 text-xs font-tabular">
              <div className="flex justify-between">
                <span className="font-sans text-[var(--text-dust)]">Jeden mecz (4 równania):</span>
                <strong className="text-white">{formatPln(totalRevenuePerMatchPln)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[var(--text-dust)]">
                  Aktywni widzowie w Oknie #{activeWindow.windowNumber}:
                </span>
                <strong className="text-white">
                  {formatPlNumber(engagedUsersActiveWindow)} os.
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[var(--text-dust)]">Łączna liczba wyświetleń 30s:</span>
                <strong className="text-[var(--track-green)]">
                  {formatPlNumber(totalSecondScreenViewsMatch * activeScale.matches)}
                </strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
