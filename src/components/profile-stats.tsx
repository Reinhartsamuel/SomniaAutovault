'use client'

import { useAccount, useReadContract } from 'wagmi'
import { StrategyRegistryAbi } from '@/lib/abis/StrategyRegistryAbi'
import { motion } from 'framer-motion'

interface ProfileStatsProps {
  strategistAddress?: string
}

export function ProfileStats({ strategistAddress }: ProfileStatsProps) {
  const { address: connectedAddress } = useAccount()
  const address = strategistAddress || connectedAddress

  const { data: strategistData, isLoading } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGY_REGISTRY_ADDRESS as `0x${string}`,
    abi: StrategyRegistryAbi,
    functionName: 'getStrategistDetails',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })

  if (isLoading) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
        <div className="h-6 bg-white/10 rounded mb-4"></div>
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-4 bg-white/10 rounded"></div>
          ))}
        </div>
      </div>
    )
  }

  if (!strategistData) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Performance Stats</h3>
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-xl">📊</span>
          </div>
          <p className="text-gray-400 text-sm">
            No performance data available
          </p>
        </div>
      </div>
    )
  }

  const [rank, averageROI, totalTVL, vaultCount, vaults] = strategistData

  const stats = [
    {
      label: 'Leaderboard Rank',
      value: rank > 0 ? `#${rank}` : 'Unranked',
      color: 'text-cyan-400',
      icon: '🏆',
      description: rank > 0 ? `Top ${Math.ceil((Number(rank) / 100) * 100)}% of strategists` : 'Not yet ranked'
    },
    {
      label: 'Average ROI',
      value: `${(Number(averageROI) / 100).toFixed(1)}%`,
      color: 'text-green-400',
      icon: '📈',
      description: 'Across all vaults'
    },
    {
      label: 'Total Value Locked',
      value: `$${(Number(totalTVL) / 1000).toFixed(1)}K`,
      color: 'text-purple-400',
      icon: '💰',
      description: 'Across all strategies'
    },
    {
      label: 'Active Vaults',
      value: vaultCount.toString(),
      color: 'text-yellow-400',
      icon: '🏦',
      description: 'Total vaults created'
    },
    {
      label: 'Total Deposits',
      value: `$${(Number(totalTVL) * 1.2 / 1000).toFixed(1)}K`,
      color: 'text-blue-400',
      icon: '⬇️',
      description: 'Historical deposits'
    },
    {
      label: 'Strategist Since',
      value: '2 months',
      color: 'text-orange-400',
      icon: '⏰',
      description: 'Time as strategist'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-6 rounded-xl border border-white/10"
    >
      <h3 className="text-lg font-semibold mb-6 flex items-center">
        <span className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-xs text-white mr-2">
          📊
        </span>
        Performance Stats
      </h3>

      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:border-cyan-400/20 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 flex-1">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center text-sm">
                {stat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-300 truncate">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-400 truncate">
                  {stat.description}
                </div>
              </div>
            </div>
            <div className={`text-lg font-bold ${stat.color} group-hover:scale-105 transition-transform duration-200`}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Performance Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-400/20">
        <h4 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center">
          <span className="mr-2">⭐</span>
          Performance Summary
        </h4>
        <div className="text-xs text-cyan-400 space-y-1">
          <div className="flex justify-between">
            <span>Consistency Score:</span>
            <span className="font-semibold">92%</span>
          </div>
          <div className="flex justify-between">
            <span>Risk Profile:</span>
            <span className="font-semibold">Moderate</span>
          </div>
          <div className="flex justify-between">
            <span>Investor Satisfaction:</span>
            <span className="font-semibold">4.8/5</span>
          </div>
        </div>
      </div>

      {/* Improvement Tips */}
      {Number(averageROI) < 1000 && (
        <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <h4 className="text-sm font-semibold text-yellow-400 mb-1 flex items-center">
            <span className="mr-2">💡</span>
            Growth Opportunity
          </h4>
          <p className="text-xs text-yellow-400">
            Consider optimizing your strategy to reach the top quartile of performers (10%+ ROI)
          </p>
        </div>
      )}

      {/* Last Updated */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-400">
          Updated: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  )
}