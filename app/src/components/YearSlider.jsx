import React from 'react'
import { Slider } from './ui/slider'
import { useStore } from '../store/useStore'

const YearSlider = () => {
  const { years, selectedYear, setSelectedYear } = useStore()
  
  const handleValueChange = (value) => {
    const yearIndex = value[0]
    setSelectedYear(years[yearIndex])
  }
  
  const currentIndex = years.indexOf(selectedYear)
  
  return (
    <div className="w-full bg-white p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Olympic Year</h2>
        <span className="text-3xl font-bold text-primary">{selectedYear}</span>
      </div>
      
      <Slider
        value={[currentIndex]}
        onValueChange={handleValueChange}
        max={years.length - 1}
        step={1}
        className="w-full"
      />
      
      <div className="flex justify-between mt-2 text-sm text-muted-foreground">
        <span>{years[0]}</span>
        <span>{years[years.length - 1]}</span>
      </div>
      
      <p className="mt-4 text-sm text-muted-foreground">
        Drag the slider to view different Olympic years. Click on any country to see trends over time.
      </p>
    </div>
  )
}

export default YearSlider

