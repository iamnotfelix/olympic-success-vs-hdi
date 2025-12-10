import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useStore } from '../store/useStore'

const CountryModal = () => {
  const { isModalOpen, closeModal, selectedCountry, dataByCountry } = useStore()
  
  if (!selectedCountry || !dataByCountry[selectedCountry]) {
    return null
  }
  
  const countryInfo = dataByCountry[selectedCountry]
  const chartData = countryInfo.data
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-semibold">{payload[0].payload.year}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {typeof entry.value === 'number' 
                ? (entry.value < 10 ? entry.value.toFixed(3) : entry.value)
                : entry.value}
            </p>
          ))}
          {payload[0].payload.ratio && (
            <p className="text-sm text-muted-foreground">
              Ratio: {payload[0].payload.ratio.toFixed(2)}
            </p>
          )}
          {payload[0].payload.ratio_per_million && (
            <p className="text-sm text-muted-foreground">
              Per Capita: {payload[0].payload.ratio_per_million.toFixed(2)}
            </p>
          )}
          {payload[0].payload.population && (
            <p className="text-sm text-muted-foreground">
              Pop: {(payload[0].payload.population / 1e6).toFixed(2)}M
            </p>
          )}
        </div>
      )
    }
    return null
  }
  
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{countryInfo.country}</DialogTitle>
          <DialogDescription>
            Olympic performance and Human Development Index trends over time
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-4 space-y-6">
          {/* Summary Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Years</p>
              <p className="text-2xl font-bold text-blue-600">{chartData.length}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Medals</p>
              <p className="text-2xl font-bold text-green-600">
                {chartData.reduce((sum, d) => sum + d.medal_count, 0)}
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Latest HDI</p>
              <p className="text-2xl font-bold text-purple-600">
                {chartData[chartData.length - 1].hdi.toFixed(3)}
              </p>
            </div>
          </div>
          
          {/* HDI Chart */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Human Development Index</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  domain={[0, 1]}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="hdi"
                  name="HDI"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* Medal Count Chart */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Medal Count</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="medal_count"
                  name="Medals"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* Combined Dual-Axis Chart */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Combined View</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  yAxisId="left"
                  domain={[0, 1]}
                  tick={{ fontSize: 12 }}
                  label={{ value: 'HDI', angle: -90, position: 'insideLeft' }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 12 }}
                  label={{ value: 'Medals', angle: 90, position: 'insideRight' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="hdi"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  name="HDI"
                  dot={{ r: 3 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="medal_count"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Medals"
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* Insights */}
          <div className="p-4 bg-slate-50 rounded-lg">
            <h4 className="font-semibold mb-2">Key Insights</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>
                • HDI change: {(chartData[chartData.length - 1].hdi - chartData[0].hdi).toFixed(3)} 
                ({chartData[0].year} to {chartData[chartData.length - 1].year})
              </li>
              <li>
                • Average medals per Olympics: {(chartData.reduce((sum, d) => sum + d.medal_count, 0) / chartData.length).toFixed(1)}
              </li>
              <li>
                • Best performance: {Math.max(...chartData.map(d => d.medal_count))} medals 
                in {chartData.find(d => d.medal_count === Math.max(...chartData.map(d => d.medal_count)))?.year}
              </li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CountryModal

