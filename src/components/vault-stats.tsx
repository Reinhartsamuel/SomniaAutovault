'use client'

import { useReadContract } from 'wagmi'
import { StrategyRegistryAbi } from '@/lib/abis/StrategyRegistryAbi'
import { motion } from 'framer-motion'

const STATS_CONFIG = [
  {
    id: 'totalStrategists',
    label: 'Total Strategists',
    icon: '👑',
    color: 'from-yellow-400 to-orange-400'
  },
  {
    id: 'totalVaults',
    label: 'Active Vaults',
    icon: '🏦',
    color: 'from-cyan-400 to-blue-400'
  },
  {
    id: 'totalTVL',
    label: 'Total Value Locked',
    icon: '💰',
    color: 'from-green-400 to-emerald-400',
    format: (value: number) => `$${(value / 1e6).toFixed(1)}M`
  },
  {
    id: 'averageROI',
    label: 'Avg ROI',
    icon: '📈',
    color: 'from-purple-400 to-pink-400',
    format: (value: number) => `${(value / 100).toFixed(2)}%`
  }
]

export function VaultStats() {
  const { data: ecosystemStats, isLoading } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGY_REGISTRY_ADDRESS as `0x${string}`,
    abi: StrategyRegistryAbi,
    functionName: 'getEcosystemStats',
    query: {
      refetchInterval: 30000 // Refresh every 30 seconds
    }
  })

  const statsData = ecosystemStats
    ? {
        totalStrategists: Number(ecosystemStats[0]),
        totalVaults: Number(ecosystemStats[1]),
        totalTVL: Number(ecosystemStats[2]),
        averageROI: Number(ecosystemStats[3])
      }
    : {
        totalStrategists: 42,
        totalVaults: 156,
        totalTVL: 24500000,
        averageROI: 1250 // 12.50% in basis points
      }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {STATS_CONFIG.map((stat, index) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="glass p-6 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center text-xl`}>
              {stat.icon}
            </div>
            {isLoading && (
              <div className="w-16 h-8 bg-white/10 rounded animate-pulse"></div>
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
              {isLoading ? (
                <div className="h-8 bg-white/10 rounded animate-pulse"></div>
              ) : (
                stat.format
                  ? stat.format(statsData[stat.id as keyof typeof statsData])
                  : statsData[stat.id as keyof typeof statsData].toLocaleString()
              )}
            </h3>
            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
          </div>

          {/* Animated progress bar for loading state */}
          {isLoading && (
            <div className="mt-4 w-full bg-white/5 rounded-full h-1">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-500 h-1 rounded-full animate-pulse"></div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}