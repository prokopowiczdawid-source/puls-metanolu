import { useState } from 'react'
import { TabExecutiveSummary } from './components/TabExecutiveSummary'
import { TabJargonWall } from './components/TabJargonWall'
import { TabTractorWindows } from './components/TabTractorWindows'
import { TabOffMatchdayCalendar } from './components/TabOffMatchdayCalendar'
import { HelmetFourStripe, SpeedwayHelmetSvg } from './components/SpeedwayGraphics'
import { EXECUTIVE_SUMMARY_METRICS } from './data/semanticAudit'
import { formatPlNumber } from './utils/formatters'

export type StrategicTabId = 'summary' | 'jargon' | 'tractor' | 'calendar'

const TABS_CONFIG: {
  id: StrategicTabId
  helmet: 'red' | 'blue' | 'white' | 'yellow'
  title: string
  subtitle: string
}[] = [
  {
    id: 'summary',
    helmet: 'red',
    title: 'Gdzie są zasięgi',
    subtitle: 'Formaty YouTube i potencjał',
  },
  {
    id: 'jargon',
    helmet: 'blue',
    title: 'Żargon vs nowi kibice',
    subtitle: '113 pytań z Google i zmiana tytułów',
  },
  {
    id: 'tractor',
    helmet: 'white',
    title: 'Przerwy na traktor',
    subtitle: '15 biegów, 4 równania i drugi ekran',
  },
  {
    id: 'calendar',
    helmet: 'yellow',
    title: 'Tydzień między meczami',
    subtitle: 'Plan Pn–Sob i mapa Google Trends',
  },
]

export function App() {
  const [activeTab, setActiveTab] = useState<StrategicTabId>('summary')

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-shale)] text-[var(--text-chalk)]">
      {/* Top 4-Helmet Color Signature Bar */}
      <HelmetFourStripe />

      {/* Speedway Stadium Hero Masthead */}
      <header className="relative overflow-hidden border-b border-[var(--line-subtle)]">
        {/* Background Speedway Action Photography */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="./images/hero-night.jpg"
            alt="Czterech żużlowców w kaskach czerwonym, niebieskim, białym i żółtym wchodzących ślizgiem w pierwszy łuk"
            className="w-full h-full object-cover object-[center_42%] opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e12] via-[#0c0e12]/88 to-[#0c0e12]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e12] via-transparent to-[#0c0e12]/50" />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 lg:pt-10 lg:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <h1 className="font-display font-extrabold italic uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[0.95]">
                PULS METANOLU
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-dust)] max-w-2xl leading-relaxed">
                Atlas polskiego żużla w wyszukiwarce Google i na YouTube. Czego naprawdę szukają
                ludzie, dlaczego trudny język zamyka drogę do dużych miast i co dzieje się z uwagą
                widza, gdy na tor wyjeżdża traktor.
              </p>
            </div>

            {/* Clean Scoreboard Numbers on the Right (No pill clutter) */}
            <div className="lg:col-span-4 flex items-center lg:justify-end gap-6 sm:gap-8 border-t lg:border-t-0 border-[var(--line-subtle)] pt-4 lg:pt-0">
              <div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-amber-400 leading-none">
                  {EXECUTIVE_SUMMARY_METRICS.totalMappedIntents}
                </div>
                <div className="text-xs text-[var(--text-dust)] mt-1">zbadanych haseł</div>
              </div>
              <div className="h-8 w-px bg-[var(--line-subtle)]" />
              <div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-none">
                  {EXECUTIVE_SUMMARY_METRICS.analyzedVideosCount}
                </div>
                <div className="text-xs text-[var(--text-dust)] mt-1">filmów na YT</div>
              </div>
              <div className="h-8 w-px bg-[var(--line-subtle)]" />
              <div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-none">
                  4,95 mln
                </div>
                <div className="text-xs text-[var(--text-dust)] mt-1">wyświetleń</div>
              </div>
            </div>
          </div>

          {/* 4 Gate-Colored Navigation Tabs */}
          <nav
            aria-label="Główne sekcje raportu"
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {TABS_CONFIG.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-xl px-4 py-3.5 text-left transition cursor-pointer border flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isActive
                      ? 'bg-[#222936] text-white border-amber-400 shadow-lg'
                      : 'bg-[#12161c]/85 text-[var(--text-dust)] border-[var(--line-subtle)] hover:bg-[#181d25] hover:text-white'
                  }`}
                >
                  <SpeedwayHelmetSvg color={tab.helmet} size={26} />
                  <div className="min-w-0">
                    <div className="font-display font-bold uppercase text-lg tracking-wide leading-tight text-white truncate">
                      {tab.title}
                    </div>
                    <div className="text-xs text-[var(--text-dust)] truncate mt-0.5">
                      {tab.subtitle}
                    </div>
                  </div>
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'summary' && (
          <TabExecutiveSummary onNavigateTab={setActiveTab} />
        )}
        {activeTab === 'jargon' && <TabJargonWall />}
        {activeTab === 'tractor' && <TabTractorWindows />}
        {activeTab === 'calendar' && <TabOffMatchdayCalendar />}
      </main>

      {/* Clean Minimal Footer with Checkered Accent */}
      <footer className="mt-10 border-t border-[var(--line-subtle)] bg-[#0a0c10]">
        <div className="h-2 w-full checkered-strip opacity-35" />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="font-display font-bold uppercase tracking-wider text-sm text-[var(--text-dust)]">
            PULS METANOLU • Polski Żużel w Danych
          </span>
          <span className="font-tabular">
            259 zapytań Google PL • 158 podpowiedzi YouTube PL • {formatPlNumber(EXECUTIVE_SUMMARY_METRICS.totalAnalyzedViews)} wyświetleń wideo
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
