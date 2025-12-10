import React, { useState, useEffect, useCallback, useMemo } from 'react'
import Map, { Source, Layer } from 'react-map-gl'
import { useStore } from '../store/useStore'
import { getColorForRatio } from '../lib/utils'
import { olympicToIso, isoToOlympic } from '../lib/countryCodeMapping'

// Get Mapbox token from environment variable or use placeholder
// To set your token, create a .env file with: VITE_MAPBOX_TOKEN=your_token_here
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || ''

// Note: Get your free token at https://account.mapbox.com/access-tokens/

const MapView = () => {
  const { selectedYear, dataByYear, openModal, selectedMetric } = useStore()
  const [hoveredCountry, setHoveredCountry] = useState(null)
  const [hoveredIsoCode, setHoveredIsoCode] = useState(null)
  const [viewState, setViewState] = useState({
    longitude: 0,
    latitude: 20,
    zoom: 1.5
  })

  const currentYearData = useMemo(() => {
    return dataByYear[selectedYear] || []
  }, [selectedYear, dataByYear])

  // Create a lookup map for country data
  const countryDataMap = useMemo(() => {
    const map = {}
    currentYearData.forEach(item => {
      map[item.code] = item
    }
    )
    return map
  }, [currentYearData])

  // Create paint property for choropleth
  // We need to map Olympic codes to ISO codes for Mapbox
  const fillColorExpression = useMemo(() => {
    const expression = ['match', ['get', 'iso_3166_1_alpha_3']]
    
    const mappedCodes = []
    currentYearData.forEach(item => {
      // Use the appropriate normalized ratio based on selected metric
      const ratioNorm = selectedMetric === 'per_million' 
        ? item.ratio_norm_per_million 
        : item.ratio_norm
      const color = getColorForRatio(ratioNorm)
      
      // Map Olympic code (from data) to ISO code (for Mapbox)
      const isoCode = olympicToIso[item.code]
      if (isoCode) {
        expression.push(isoCode, color)
        mappedCodes.push({ olympic: item.code, iso: isoCode, country: item.country })
      } else {
        console.warn('No ISO mapping for Olympic code:', item.code, item.country)
      }
    })
    
    console.log('Mapped countries for year', currentYearData[0]?.year, ':', mappedCodes.length)
    console.log('Sample mappings:', mappedCodes.slice(0, 10))
    
    // Default color for countries without data
    expression.push('#e0e0e0')
    
    return expression
  }, [currentYearData, selectedMetric])

  const handleClick = useCallback((event) => {
    if (event.features && event.features.length > 0) {
      const feature = event.features[0]
      console.log('Clicked country properties:', feature.properties)
      const isoCode = feature.properties.iso_3166_1_alpha_3 || feature.properties.iso_3166_1
      // Convert ISO code to Olympic code
      const olympicCode = isoToOlympic[isoCode]
      
      console.log('ISO Code:', isoCode, 'Olympic Code:', olympicCode)
      
      if (olympicCode && countryDataMap[olympicCode]) {
        openModal(olympicCode)
      } else {
        console.log('No data found for country. Available data codes:', Object.keys(countryDataMap))
      }
    }
  }, [countryDataMap, openModal])

  const handleHover = useCallback((event) => {
    if (event.features && event.features.length > 0) {
      const feature = event.features[0]
      const isoCode = feature.properties.iso_3166_1_alpha_3 || feature.properties.iso_3166_1
      // Convert ISO code to Olympic code
      const olympicCode = isoToOlympic[isoCode]
      
      if (olympicCode && countryDataMap[olympicCode]) {
        setHoveredCountry(olympicCode)
        setHoveredIsoCode(isoCode)
      } else {
        setHoveredCountry(null)
        setHoveredIsoCode(null)
      }
    } else {
      setHoveredCountry(null)
      setHoveredIsoCode(null)
    }
  }, [countryDataMap])

  const handleMouseLeave = useCallback(() => {
    setHoveredCountry(null)
    setHoveredIsoCode(null)
  }, [])

  // Cursor style based on hover
  const getCursor = useCallback(() => {
    return hoveredCountry ? 'pointer' : 'grab'
  }, [hoveredCountry])

  return (
    <div className="relative w-full h-full">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/light-v11"
        mapboxAccessToken={MAPBOX_TOKEN}
        interactiveLayerIds={['country-fills']}
        onClick={handleClick}
        onMouseMove={handleHover}
        onMouseLeave={handleMouseLeave}
        cursor={getCursor()}
      >
        <Source
          id="countries"
          type="vector"
          url="mapbox://mapbox.country-boundaries-v1"
        >
          <Layer
            id="country-fills"
            type="fill"
            source-layer="country_boundaries"
            paint={{
              'fill-color': fillColorExpression,
              'fill-opacity': [
                'case',
                ['==', ['get', 'iso_3166_1_alpha_3'], hoveredIsoCode || ''],
                0.8,
                0.6
              ]
            }}
            transition={{
              duration: 300
            }}
          />
          <Layer
            id="country-borders"
            type="line"
            source-layer="country_boundaries"
            paint={{
              'line-color': '#ffffff',
              'line-width': [
                'case',
                ['==', ['get', 'iso_3166_1_alpha_3'], hoveredIsoCode || ''],
                2,
                0.5
              ]
            }}
          />
        </Source>
      </Map>
      
      {/* Hover Tooltip */}
      {hoveredCountry && countryDataMap[hoveredCountry] && (
        <div className="absolute top-4 left-4 bg-white p-4 rounded-lg shadow-lg z-10 pointer-events-none max-w-xs">
          <h3 className="font-bold text-lg">{countryDataMap[hoveredCountry].country}</h3>
          <div className="mt-2 space-y-1 text-sm">
            <p><span className="font-semibold">Medals:</span> {countryDataMap[hoveredCountry].medal_count}</p>
            <p><span className="font-semibold">HDI:</span> {countryDataMap[hoveredCountry].hdi?.toFixed(3) ?? 'N/A'}</p>
            {selectedMetric === 'per_million' ? (
              <>
                <p><span className="font-semibold">Population:</span> {countryDataMap[hoveredCountry].population 
                  ? (countryDataMap[hoveredCountry].population / 1e6).toFixed(2) + 'M' 
                  : 'N/A'}</p>
                <p><span className="font-semibold">Per Capita Ratio:</span> {countryDataMap[hoveredCountry].ratio_per_million?.toFixed(2) ?? 'N/A'}</p>
              </>
            ) : (
              <p><span className="font-semibold">Ratio:</span> {countryDataMap[hoveredCountry].ratio?.toFixed(2) ?? 'N/A'}</p>
            )}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Click to view trends</p>
        </div>
      )}
      
      {/* Legend */}
      <div className="absolute bottom-8 right-4 bg-white p-4 rounded-lg shadow-lg z-10">
        <h4 className="font-semibold text-sm mb-2">
          {selectedMetric === 'per_million' ? 'Per Capita Ratio' : 'Medal/HDI Ratio'}
        </h4>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded" style={{ backgroundColor: '#ffffcc' }}></div>
            <span className="text-xs">Very Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded" style={{ backgroundColor: '#feb24c' }}></div>
            <span className="text-xs">Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded" style={{ backgroundColor: '#fc4e2a' }}></div>
            <span className="text-xs">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded" style={{ backgroundColor: '#e31a1c' }}></div>
            <span className="text-xs">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded" style={{ backgroundColor: '#800026' }}></div>
            <span className="text-xs">Very High</span>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-2 border-t">
            <div className="w-6 h-4 rounded" style={{ backgroundColor: '#e0e0e0' }}></div>
            <span className="text-xs">No Data</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MapView

