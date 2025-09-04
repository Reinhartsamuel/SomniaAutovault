'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useVaults } from '@/hooks/useVaults'
import { useAccount } from 'wagmi'

interface VaultGridProps {
  filters?: {
    search: string
    sortBy: 'roi' | 'tvl' | 'apy' | 'newest'
    riskLevel: string[]
    minApy: number
  }
}

export function VaultGrid({ filters }: VaultGridProps) {
  const { vaults, isLoading } = useVaults()
  const { isConnected } = useAccount()

  // Apply filters
  const filteredVaults = vaults
    .filter(vault => {
      if (!filters) return true
      
      // Search filter
      if (filters.search && !vault.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      
      // Risk level filter
      if (filters.riskLevel.length > 0) {
        const riskLevel = getRiskLevel(vault.apy || 0)
        if (!filters.riskLevel.includes(riskLevel)) {
          return false
        }
      }
      
      // Min APY filter
      if (vault.apy && vault.apy < filters.minApy) {
        return false
      }
      
      return true
    })
    .sort((a, b) => {
      if (!filters) return 0
      
      switch (filters.sortBy) {
        case 'roi':
          return (b.roi || 0) - (a.roi || 0)
        case 'tvl':
          return (b.tvl || 0) - (a.tvl || 0)
        case 'apy':
          return (b.apy || 0) - (a.apy || 0)
        case 'newest':
          return b.createdAt - a.createdAt
        default:
          return 0
      }
    })

  const getRiskLevel = (apy: number): string => {
    if (apy < 8) return 'Low'
    if (apy < 15) return 'Medium'
    return 'High'
  }

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Low': return 'text-green-400'
      case 'Medium': return 'text-yellow-400'
      case 'High': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getBadge = (vault: any) => {
    const roi = vault.roi || 0
    const tvl = vault.tvl || 0
    
    if (roi > 20) return '🏆 Top Performer'
    if (tvl > 1000000) return '🐋 Whale Favorite'
    if (vault.apy && vault.apy > 25) return '🚀 High Growth'
    return '⭐ New'
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="glass p-6 rounded-xl border border-white/10 animate-pulse">
            <div className="h-6 bg-white/10 rounded mb-4"></div>
            <div className="h-4 bg-white/10 rounded mb-2"></div>
            <div className="h-4 bg-white/10 rounded mb-4"></div>
            <div className="h-10 bg-white/10 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  if (filteredVaults.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="glass p-8 rounded-xl border border-white/10">
          <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔍</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">No vaults found</h3>
          <p className="text-gray-400">
            {vaults.length === 0 
              ? 'No vaults have been created yet. Be the first to create one!'
              : 'Try adjusting your filters to see more results.'
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {filteredVaults.map((vault, index) => (
        <motion.div
          key={vault.address}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="group"
        >
          <Link href={`/vault/${vault.address}`}>
            <div className="glass p-6 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300 h-full flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-cyan-400 transition-colors line-clamp-1">
                    {vault.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    by {vault.strategist.slice(0, 6)}...{vault.strategist.slice(-4)}
                  </p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {vault.roi ? `${vault.roi.toFixed(1)}%` : '0%'}
                </div>
              </div>

              {/* Badge */}
              <div className="mb-4">
                <span className="inline-block px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full border border-cyan-400/30">
                  {getBadge(vault)}
                </span>
              </div>

              {/* Stats */}
              <div className="space-y-2 mb-4 flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">APY</span>
                  <span className="font-semibold text-green-400">
                    {vault.apy ? `${vault.apy.toFixed(1)}%` : '0%'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">TVL</span>
                  <span className="font-semibold">
                    ${vault.tvl ? (vault.tvl / 1000).toFixed(1) + 'K' : '0'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Risk</span>
                  <span className={`font-semibold ${getRiskColor(getRiskLevel(vault.apy || 0))}`}>
                    {getRiskLevel(vault.apy || 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Age</span>
                  <span className="font-semibold text-gray-300">
                    {Math.floor((Date.now() / 1000 - vault.createdAt) / 86400)}d
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isConnected
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:shadow-lg hover:shadow-cyan-500/25'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
                disabled={!isConnected}
              >
                {isConnected ? 'Deposit' : 'Connect Wallet'}
              </motion.button>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}