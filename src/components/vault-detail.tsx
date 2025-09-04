'use client'

import { useVault } from '@/hooks/useVaults'
import { motion } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'

interface VaultDetailProps {
  vaultId: string
}

export function VaultDetail({ vaultId }: VaultDetailProps) {
  const { vault, isLoading } = useVault(vaultId)

  if (isLoading) {
    return (
      <div className="glass p-8 rounded-xl border border-white/10 animate-pulse">
        <div className="h-8 bg-white/10 rounded mb-4"></div>
        <div className="h-4 bg-white/10 rounded mb-8"></div>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-white/10 rounded"></div>
          ))}
        </div>
        <div className="h-32 bg-white/10 rounded"></div>
      </div>
    )
  }

  if (!vault) {
    return (
      <div className="glass p-8 rounded-xl border border-white/10 text-center">
        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">❌</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">Vault Not Found</h3>
        <p className="text-gray-400">The requested vault could not be found.</p>
      </div>
    )
  }

  const getRiskLevel = (apy: number): string => {
    if (apy < 8) return 'Low'
    if (apy < 15) return 'Medium'
    return 'High'
  }

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Low': return 'bg-green-500/20 text-green-400 border-green-400/30'
      case 'Medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30'
      case 'High': return 'bg-red-500/20 text-red-400 border-red-400/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-400/30'
    }
  }

  const riskLevel = getRiskLevel(vault.apy || 0)
  const riskColor = getRiskColor(riskLevel)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-8 rounded-xl border border-white/10"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{vault.name}</h1>
          <p className="text-gray-400">
            by <span className="text-cyan-400 font-mono">{vault.strategist}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${riskColor}`}>
            {riskLevel} Risk
          </span>
          <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {vault.roi ? `${vault.roi.toFixed(1)}%` : '0%'}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-cyan-400 mb-1">
            {vault.apy ? `${vault.apy.toFixed(1)}%` : '0%'}
          </div>
          <div className="text-sm text-gray-400">APY</div>
        </div>

        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-green-400 mb-1">
            ${vault.tvl ? (vault.tvl / 1000).toFixed(1) + 'K' : '0'}
          </div>
          <div className="text-sm text-gray-400">TVL</div>
        </div>

        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-purple-400 mb-1">
            {vault.pricePerShare ? (vault.pricePerShare / 1e18).toFixed(4) : '1.0000'}
          </div>
          <div className="text-sm text-gray-400">Share Price</div>
        </div>

        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            {vault.totalDeposits ? (vault.totalDeposits / 1000).toFixed(1) + 'K' : '0'}
          </div>
          <div className="text-sm text-gray-400">Total Deposits</div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="text-lg font-semibold mb-3">Vault Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Strategist Fee:</span>
              <span className="font-medium">5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Deposit Token:</span>
              <span className="font-medium">USDC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Created:</span>
              <span className="font-medium">
                {formatDistanceToNow(new Date(vault.createdAt * 1000), { addSuffix: true })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Vault Address:</span>
              <span className="font-mono text-xs text-cyan-400">
                {vault.address.slice(0, 8)}...{vault.address.slice(-6)}
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Performance</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Total ROI:</span>
              <span className="font-medium text-green-400">
                {vault.roi ? `${vault.roi.toFixed(1)}%` : '0%'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Withdrawals:</span>
              <span className="font-medium">
                ${vault.totalWithdrawals ? (vault.totalWithdrawals / 1000).toFixed(1) + 'K' : '0'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Current Shares:</span>
              <span className="font-medium">
                {vault.currentShares ? (vault.currentShares / 1000).toFixed(1) + 'K' : '0'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Next Compound:</span>
              <span className="font-medium">
                {vault.nextCompoundTime ? formatDistanceToNow(new Date(vault.nextCompoundTime * 1000), { addSuffix: true }) : 'Soon'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Strategy Overview</h3>
        <p className="text-gray-300 leading-relaxed">
          This vault employs a sophisticated yield farming strategy that automatically compounds
          rewards to maximize returns. The strategy focuses on low-risk DeFi protocols with
          sustainable yields and employs risk management techniques to protect investor capital.
        </p>
      </div>
    </motion.div>
  )
}