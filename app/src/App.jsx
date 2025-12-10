import React from 'react'
import MapView from './components/MapView'
import YearSlider from './components/YearSlider'
import MetricToggle from './components/MetricToggle'
import CountryModal from './components/CountryModal'
import { Trophy } from 'lucide-react'

function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-md z-20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Olympic Medals vs HDI Visualizer</h1>
              <p className="text-sm text-muted-foreground">
                Exploring the relationship between Olympic performance and Human Development Index
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-hidden">
        {/* Map Container */}
        <div className="flex-1 rounded-lg overflow-hidden shadow-lg bg-white">
          <MapView />
        </div>

        {/* Sidebar */}
        <aside className="lg:w-96 flex flex-col gap-4">
          {/* Year Slider */}
          <YearSlider />
          
          {/* Metric Toggle */}
          <MetricToggle />
          
          {/* Info Panel */}
          <div className="bg-white p-6 rounded-lg shadow-lg flex-1 overflow-auto">
            <h2 className="text-xl font-bold mb-4">About This Visualization</h2>
            
            <div className="space-y-4 text-sm">
              <section>
                <h3 className="font-semibold text-base mb-2">How to Use</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Use the slider above to select different Olympic years</li>
                  <li>Hover over countries to see quick stats</li>
                  <li>Click on any country to view detailed trends</li>
                  <li>Pan and zoom the map to explore different regions</li>
                </ul>
              </section>
              
              <section>
                <h3 className="font-semibold text-base mb-2">Understanding the Data</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <span className="font-medium">HDI (Human Development Index)</span>: 
                    A composite statistic measuring life expectancy, education, and income.
                  </p>
                  <p>
                    <span className="font-medium">Medal/HDI Ratio</span>: 
                    A normalized metric showing Olympic success relative to human development.
                  </p>
                  <p>
                    Countries with darker colors achieve more medals relative to their HDI,
                    suggesting strong sports programs and investment.
                  </p>
                </div>
              </section>
              
              <section>
                <h3 className="font-semibold text-base mb-2">Key Observations</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>High HDI countries often dominate medal counts</li>
                  <li>Some countries "overperform" relative to their HDI</li>
                  <li>HDI generally trends upward over time globally</li>
                  <li>Olympic participation has expanded significantly</li>
                </ul>
              </section>
              
              <section className="pt-4 border-t">
                <h3 className="font-semibold text-base mb-2">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">React</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Mapbox GL</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Recharts</span>
                  <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs">Zustand</span>
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Tailwind CSS</span>
                  <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">shadcn/ui</span>
                </div>
              </section>
            </div>
          </div>
        </aside>
      </main>

      {/* Country Detail Modal */}
      <CountryModal />
    </div>
  )
}

export default App

