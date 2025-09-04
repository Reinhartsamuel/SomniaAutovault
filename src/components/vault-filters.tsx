'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface VaultFiltersProps {
  onFiltersChange?: (filters: {
    search: string
    sortBy: 'roi' | 'tvl' | 'apy' | 'newest'
    riskLevel: string[]
    minApy: number
  }) => void
}

export function VaultFilters({ onFiltersChange }: VaultFiltersProps) {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<'roi' | 'tvl' | 'apy' | 'newest'>('roi')
  const [riskLevel, setRiskLevel] = useState<string[]>([])
  const [minApy, setMinApy] = useState(0)

  const handleRiskLevelToggle = (level: string) => {
    const newRiskLevel = riskLevel.includes(level)
      ? riskLevel.filter(r => r !== level)
      : [...riskLevel, level]
    setRiskLevel(newRiskLevel)
    onFiltersChange?.({ search, sortBy, riskLevel: newRiskLevel, minApy })
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    onFiltersChange?.({ search: value, sortBy, riskLevel, minApy })
  }

  const handleSortChange = (value: 'roi' | 'tvl' | 'apy' | 'newest') => {
    setSortBy(value)
    onFiltersChange?.({ search, sortBy: value, riskLevel, minApy })
  }

  const handleApyChange = (value: number) => {
    setMinApy(value)
    onFiltersChange?.({ search, sortBy, riskLevel, minApy: value })
  }

  const clearFilters = () => {
    setSearch('')
    setSortBy('roi')
    setRiskLevel([])
    setMinApy(0)
    onFiltersChange?.({ search: '', sortBy: 'roi', riskLevel: [], minApy: 0 })
  }

  const hasActiveFilters = search || sortBy !== 'roi' || riskLevel.length > 0 || minApy > 0

  return (
    <div className="glass p-6 rounded-xl border border-white/10">
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
        {/* Search */}
        <div className="flex-1 w-full lg:w-auto">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Search Vaults
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search by name or strategist..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full lg:w-80 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
            {search && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Sort by
          </label>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value as any)}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          >
            <option value="roi">Highest ROI</option>
            <option value="tvl">Largest TVL</option>
            <option value="apy">Highest APY</option>
            <option value="newest">Newest First</option>
          </select>
        </div>

        {/* Risk Level */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Risk Level
          </label>
          <div className="flex gap-2">
            {['Low', 'Medium', 'High'].map((level) => (
              <button
                key={level}
                onClick={() => handleRiskLevelToggle(level)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                  riskLevel.includes(level)
                    ? level === 'Low'
                      ? 'bg-green-500/20 text-green-400 border border-green-400/30'
                      : level === 'Medium'
                      ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-400/30'
                      : 'bg-red-500/20 text-red-400 border border-red-400/30'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Min APY */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Min APY: {minApy}%
          </label>
          <input
            type="range"
            min="0"
            max="50"
            step="1"
            value={minApy}
            onChange={(e) => handleApyChange(Number(e.target.value))}
            className="w-24 accent-cyan-500"
          />
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={clearFilters}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Clear All
          </motion.button>
        )}
      </div>
    </div>
  )
}