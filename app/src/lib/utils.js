import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Process olympics data
export function processOlympicsData(data) {
  const years = [...new Set(data.map(d => d.year))].sort()
  
  // Group by year
  const dataByYear = {}
  data.forEach(item => {
    if (!dataByYear[item.year]) {
      dataByYear[item.year] = []
    }
    dataByYear[item.year].push(item)
  })
  
  // Group by country code for time series
  const dataByCountry = {}
  data.forEach(item => {
    if (!dataByCountry[item.code]) {
      dataByCountry[item.code] = {
        country: item.country,
        code: item.code,
        data: []
      }
    }
    dataByCountry[item.code].data.push({
      year: item.year,
      medal_count: item.medal_count,
      hdi: item.hdi,
      population: item.population,
      ratio: item.ratio,
      ratio_norm: item.ratio_norm,
      ratio_per_million: item.ratio_per_million,
      ratio_norm_per_million: item.ratio_norm_per_million
    })
  })
  
  // Sort time series by year
  Object.values(dataByCountry).forEach(country => {
    country.data.sort((a, b) => a.year - b.year)
  })
  
  return {
    years,
    dataByYear,
    dataByCountry
  }
}

// Color scale for choropleth
export function getColorForRatio(ratioNorm) {
  if (ratioNorm === null || ratioNorm === undefined) {
    return '#e0e0e0'
  }
  
  // Color scale from light yellow to dark red
  const colors = [
    '#ffffcc',
    '#ffeda0',
    '#fed976',
    '#feb24c',
    '#fd8d3c',
    '#fc4e2a',
    '#e31a1c',
    '#bd0026',
    '#800026'
  ]
  
  const index = Math.min(Math.floor(ratioNorm * colors.length), colors.length - 1)
  return colors[index]
}

// Get legend items
export function getLegendItems() {
  return [
    { color: '#ffffcc', label: 'Very Low' },
    { color: '#feb24c', label: 'Low' },
    { color: '#fc4e2a', label: 'Medium' },
    { color: '#e31a1c', label: 'High' },
    { color: '#800026', label: 'Very High' }
  ]
}

