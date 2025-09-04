'use client'

import { useReadContract } from 'wagmi'
import { StrategyRegistryAbi } from '@/lib/abis/StrategyRegistryAbi'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface LeaderboardTableProps {
  limit?: number
}

export function LeaderboardTable({ limit = 10 }: LeaderboardTableProps) {
  const { data: leaderboardData, isLoading } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGY_REGISTRY_ADDRESS as `0x${string}`,
    abi: StrategyRegistryAbi,
    functionName: 'getLeaderboard',
    args: [BigInt(limit)],
    query: {
      refetchInterval: 30000,
    },
  })

  if (isLoading) {
    return (
      <div className="glass rounded-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <div className="h-6 bg-white/10 rounded w-1/4"></div>
        </div>
        <div className="p-6 space-y-4">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="flex items-center justify-between py-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-white/10 rounded-full"></div>
                <div className="h-4 bg-white/10 rounded w-32"></div>
              </div>
              <div className="flex items-center gap-8">
                <div className="h-4 bg-white/10 rounded w-16"></div>
                <div className="h-4 bg-white/10 rounded w-16"></div>
                <div className="h-4 bg-white/10 rounded w-16"></div>
                <div className="h-4 bg-white/10 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const leaderboard = leaderboardData || []

  if (leaderboard.length === 0) {
    return (
      <div className="glass rounded-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-semibold">Top Strategists</h3>
        </div>
        <div className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🏆</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">No Strategists Yet</h3>
          <p className="text-gray-400 mb-6">
            Be the first to create a vault and top the leaderboard!
          </p>
          <Link
            href="/create-vault"
            className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white hover:from-cyan-600 hover:to-purple-600 transition-all duration-300"
          >
            Create Your Vault
          </Link>
        </div>
      </div>
    )
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400'
    if (rank === 2) return 'text-gray-400'
    if (rank === 3) return 'text-orange-400'
    return 'text-cyan-400'
  }

  return (
    <div className="glass rounded-xl border border-white/10 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <h3 className="text-lg font-semibold">Top {limit} Strategists</h3>
      </div>

      {/* Table */}
      <div className="p-6">
        <div className="grid grid-cols-1 gap-4">
          {leaderboard.map((strategist, index) => (
            <motion.div
              key={strategist.strategist}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center p-4 rounded-lg border border-white/5 hover:border-cyan-400/20 transition-all duration-300 group"
            >
              {/* Rank */}
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${getRankColor(Number(strategist.rank))}`}>
                  {getRankBadge(Number(strategist.rank))}
                </div>
                <Link
                  href={`/profile?address=${strategist.strategist}`}
                  className="font-mono text-sm hover:text-cyan-400 transition-colors"
                >
                  {strategist.strategist.slice(0, 6)}...{strategist.strategist.slice(-4)}
                </Link>
              </div>

              {/* ROI */}
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">
                  {(Number(strategist.averageROI) / 100).toFixed(1)}%
                </div>
                <div className="text-xs text-gray-400">Avg ROI</div>
              </div>

              {/* TVL */}
              <div className="text-center">
                <div className="text-lg font-semibold">
                  ${(Number(strategist.totalTVL) / 1000).toFixed(1)}K
                </div>
                <div className="text-xs text-gray-400">TVL</div>
              </div>

              {/* Vaults */}
              <div className="text-center">
                <div className="text-lg font-semibold">
                  {strategist.vaultCount}
                </div>
                <div className="text-xs text-gray-400">Vaults</div>
              </div>

              {/* Actions */}
              <div className="text-center">
                <Link
                  href={`/vaults?strategist=${strategist.strategist}`}
                  className="inline-block px-4 py-2 bg-cyan-500/20 text-cyan-400 text-sm rounded-lg hover:bg-cyan-500/30 transition-colors"
                >
                  View Vaults
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Table Legend */}
        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-gray-400">
            <div>
              <span className="font-semibold">ROI:</span> Average return on investment across all vaults
            </div>
            <div>
              <span className="font-semibold">TVL:</span> Total value locked across all strategies
            </div>
            <div>
              <span className="font-semibold">Vaults:</span> Number of active strategy vaults
            </div>
            <div>
              <span className="font-semibold">Rank:</span> Based on ROI performance
            </div>
          </div>
        </div>

        {/* Refresh Info */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-400">
            Leaderboard updates every 30 seconds • Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  )
}