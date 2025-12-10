import React from 'react'
import { useStore } from '../store/useStore'
import { BarChart3, Users } from 'lucide-react'

const MetricToggle = () => {
  const { selectedMetric, setSelectedMetric } = useStore()

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Visualization Metric</h3>
      <div className="flex flex-col gap-2">
        <button
          onClick={() => setSelectedMetric('default')}
          className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
            selectedMetric === 'default'
              ? 'border-primary bg-blue-50 text-primary'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <BarChart3 className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <div className="font-semibold text-sm">Medal/HDI Ratio</div>
            <div className="text-xs text-muted-foreground">
              Success relative to development
            </div>
          </div>
        </button>
        
        <button
          onClick={() => setSelectedMetric('per_million')}
          className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
            selectedMetric === 'per_million'
              ? 'border-primary bg-blue-50 text-primary'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Users className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <div className="font-semibold text-sm">Per Capita Ratio</div>
            <div className="text-xs text-muted-foreground">
              Efficiency per million people
            </div>
          </div>
        </button>
      </div>
      
      <div className="mt-3 p-3 bg-slate-50 rounded text-xs text-muted-foreground">
        {selectedMetric === 'default' ? (
          <p>
            <strong>Current:</strong> Shows which countries perform well relative to their 
            Human Development Index, revealing the HDI-medal relationship.
          </p>
        ) : (
          <p>
            <strong>Current:</strong> Adjusts for population size, highlighting countries 
            with the most efficient sports programs per capita.
          </p>
        )}
      </div>
    </div>
  )
}

export default MetricToggle

