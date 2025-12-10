// Mapping from Olympic IOC codes to ISO 3166-1 alpha-3 codes
// Many countries use the same code, but some differ significantly
export const olympicToIso = {
  // Countries with different codes
  'AFG': 'AFG', // Afghanistan (same)
  'ALG': 'DZA', // Algeria
  'ARG': 'ARG', // Argentina (same)
  'ARM': 'ARM', // Armenia (same)
  'AUS': 'AUS', // Australia (same)
  'AUT': 'AUT', // Austria (same)
  'AZE': 'AZE', // Azerbaijan (same)
  'BAH': 'BHS', // Bahamas
  'BAR': 'BRB', // Barbados
  'BDI': 'BDI', // Burundi (same)
  'BEL': 'BEL', // Belgium (same)
  'BIH': 'BIH', // Bosnia and Herzegovina (same)
  'BLR': 'BLR', // Belarus (same)
  'BRA': 'BRA', // Brazil (same)
  'BUL': 'BGR', // Bulgaria
  'CAN': 'CAN', // Canada (same)
  'CHI': 'CHL', // Chile
  'CHN': 'CHN', // China (same)
  'CMR': 'CMR', // Cameroon (same)
  'COL': 'COL', // Colombia (same)
  'CRC': 'CRI', // Costa Rica
  'HRV': 'HRV', // Croatia
  'CUB': 'CUB', // Cuba (same)
  'CZE': 'CZE', // Czech Republic (same)
  'DEN': 'DNK', // Denmark
  'DOM': 'DOM', // Dominican Republic (same)
  'ECU': 'ECU', // Ecuador (same)
  'EGY': 'EGY', // Egypt (same)
  'ERI': 'ERI', // Eritrea (same)
  'ESP': 'ESP', // Spain (same)
  'EST': 'EST', // Estonia (same)
  'ETH': 'ETH', // Ethiopia (same)
  'FIN': 'FIN', // Finland (same)
  'FRA': 'FRA', // France (same)
  'GBR': 'GBR', // Great Britain (same)
  'GEO': 'GEO', // Georgia (same)
  'GER': 'DEU', // Germany
  'GHA': 'GHA', // Ghana (same)
  'GRE': 'GRC', // Greece
  'HKG': 'HKG', // Hong Kong (same)
  'HUN': 'HUN', // Hungary (same)
  'INA': 'IDN', // Indonesia
  'IND': 'IND', // India (same)
  'IRI': 'IRN', // Iran
  'IRL': 'IRL', // Ireland (same)
  'ISL': 'ISL', // Iceland (same)
  'ISR': 'ISR', // Israel (same)
  'ITA': 'ITA', // Italy (same)
  'JAM': 'JAM', // Jamaica (same)
  'JPN': 'JPN', // Japan (same)
  'KAZ': 'KAZ', // Kazakhstan (same)
  'KEN': 'KEN', // Kenya (same)
  'KGZ': 'KGZ', // Kyrgyzstan (same)
  'KOR': 'KOR', // South Korea (same)
  'KSA': 'SAU', // Saudi Arabia
  'KUW': 'KWT', // Kuwait
  'LAT': 'LVA', // Latvia
  'LTU': 'LTU', // Lithuania (same)
  'LUX': 'LUX', // Luxembourg (same)
  'MAR': 'MAR', // Morocco (same)
  'MAS': 'MYS', // Malaysia
  'MDA': 'MDA', // Moldova (same)
  'MEX': 'MEX', // Mexico (same)
  'MGL': 'MNG', // Mongolia
  'MKD': 'MKD', // North Macedonia (same)
  'MOZ': 'MOZ', // Mozambique (same)
  'MRI': 'MUS', // Mauritius
  'NAM': 'NAM', // Namibia (same)
  'NED': 'NLD', // Netherlands
  'NGR': 'NGA', // Nigeria
  'NOR': 'NOR', // Norway (same)
  'NZL': 'NZL', // New Zealand (same)
  'PAK': 'PAK', // Pakistan (same)
  'PAN': 'PAN', // Panama (same)
  'PAR': 'PRY', // Paraguay
  'PER': 'PER', // Peru (same)
  'PHI': 'PHL', // Philippines
  'POL': 'POL', // Poland (same)
  'POR': 'PRT', // Portugal
  'PRK': 'PRK', // North Korea (same)
  'PUR': 'PRI', // Puerto Rico
  'QAT': 'QAT', // Qatar (same)
  'ROU': 'ROU', // Romania (same)
  'RSA': 'ZAF', // South Africa
  'RUS': 'RUS', // Russia (same)
  'SEN': 'SEN', // Senegal (same)
  'SIN': 'SGP', // Singapore
  'SLO': 'SVN', // Slovenia
  'SRB': 'SRB', // Serbia (same)
  'SRI': 'LKA', // Sri Lanka
  'SUI': 'CHE', // Switzerland
  'SUR': 'SUR', // Suriname (same)
  'SVK': 'SVK', // Slovakia (same)
  'SWE': 'SWE', // Sweden (same)
  'SYR': 'SYR', // Syria (same)
  'TGA': 'TON', // Tonga
  'THA': 'THA', // Thailand (same)
  'TPE': 'TWN', // Chinese Taipei (Taiwan)
  'TTO': 'TTO', // Trinidad and Tobago
  'TUN': 'TUN', // Tunisia (same)
  'TUR': 'TUR', // Turkey (same)
  'UAE': 'ARE', // United Arab Emirates
  'UGA': 'UGA', // Uganda (same)
  'UKR': 'UKR', // Ukraine (same)
  'URU': 'URY', // Uruguay
  'USA': 'USA', // United States (same)
  'UZB': 'UZB', // Uzbekistan (same)
  'VEN': 'VEN', // Venezuela (same)
  'VIE': 'VNM', // Vietnam
  'ZAM': 'ZMB', // Zambia
  'ZIM': 'ZWE', // Zimbabwe
  
  // Historical codes
  'EUA': 'DEU', // East Germany (now Germany)
  'EUN': 'RUS', // Unified Team (former Soviet republics, map to Russia)
  'FRG': 'DEU', // West Germany (now Germany)
  'URS': 'RUS', // USSR (now Russia)
  'TCH': 'CZE', // Czechoslovakia (now Czech Republic)
  'YUG': 'SRB', // Yugoslavia (now Serbia)
  'SCG': 'SRB', // Serbia and Montenegro (now Serbia)
}

// Reverse mapping: ISO to Olympic
// We need to handle cases where multiple Olympic codes map to the same ISO code
// Prioritize modern codes over historical ones
export const isoToOlympic = {}

// Historical codes that should NOT override modern codes
const historicalCodes = new Set(['EUA', 'FRG', 'URS', 'TCH', 'YUG', 'SCG', 'EUN'])

// First pass: add all non-historical mappings
Object.entries(olympicToIso).forEach(([olympic, iso]) => {
  if (!historicalCodes.has(olympic)) {
    isoToOlympic[iso] = olympic
  }
})

// Second pass: add historical mappings only if no modern mapping exists
Object.entries(olympicToIso).forEach(([olympic, iso]) => {
  if (historicalCodes.has(olympic) && !isoToOlympic[iso]) {
    isoToOlympic[iso] = olympic
  }
})

