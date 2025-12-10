import { create } from 'zustand'
import olympicsData from '../../olympics_hdi.json'
import { processOlympicsData } from '../lib/utils'

const { years, dataByYear, dataByCountry } = processOlympicsData(olympicsData)

export const useStore = create((set) => ({
  // Data
  years,
  dataByYear,
  dataByCountry,
  
  // Current selected year
  selectedYear: years[years.length - 1], // Default to latest year
  setSelectedYear: (year) => set({ selectedYear: year }),
  
  // Selected country for modal
  selectedCountry: null,
  setSelectedCountry: (countryCode) => set({ selectedCountry: countryCode }),
  
  // Modal state
  isModalOpen: false,
  openModal: (countryCode) => set({ isModalOpen: true, selectedCountry: countryCode }),
  closeModal: () => set({ isModalOpen: false, selectedCountry: null }),
  
  // Metric selection: 'default' or 'per_million'
  selectedMetric: 'default',
  setSelectedMetric: (metric) => set({ selectedMetric: metric }),
}))

