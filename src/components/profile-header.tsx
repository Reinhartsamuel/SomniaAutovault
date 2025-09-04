'use client'

import { useAccount, useReadContract } from 'wagmi'
import { StrategyRegistryAbi } from '@/lib/abis/StrategyRegistryAbi'
import { StrategistNFTAbi } from '@/lib/abis/StrategistNFTAbi'
import { motion } from 'framer-motion'

export function ProfileHeader() {
  const { address, isConnected } = useAccount()

  const { data: strategistData, isLoading: isLoadingData } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGY_REGISTRY_ADDRESS as `0x${string}`,
    abi: StrategyRegistryAbi,
    functionName: 'getStrategistDetails',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })

  const { data: nftData, isLoading: isLoadingNFT } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGIST_NFT_ADDRESS as `0x${string}`,
    abi: StrategistNFTAbi,
    functionName: 'getStrategistData',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })

  if (!isConnected) {
    return (
      <div className="glass p-8 rounded-xl border border-white/10">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔒</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Connect Your Wallet</h3>
          <p className="text-gray-400">Connect your wallet to view your strategist profile</p>
        </div>
      </div>
    )
  }

  if (isLoadingData || isLoadingNFT) {
    return (
      <div className="glass p-8 rounded-xl border border-white/10 animate-pulse">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-20 h-20 bg-white/10 rounded-full"></div>
          <div className="flex-1">
            <div className="h-8 bg-white/10 rounded mb-2 w-1/2"></div>
            <div className="h-4 bg-white/10 rounded w-1/3"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-white/10 rounded"></div>
          ))}
        </div>
      </div>
    )
  }

  const hasNFT = nftData && nftData.vaultCount > 0
  const [rank, averageROI, totalTVL, vaultCount, vaults] = strategistData || [0, 0, 0, 0, []]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-8 rounded-xl border border-white/10"
    >
      <div className="flex items-center gap-6 mb-6">
        <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
          {hasNFT ? '🏆' : '👤'}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-1">
            {hasNFT ? 'Strategist Profile' : 'Wallet Profile'}
          </h1>
          <p className="text-gray-400 font-mono text-sm">
            {address?.slice(0, 8)}...{address?.slice(-6)}
          </p>
        </div>
      </div>

      {hasNFT ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-dark p-4 rounded-lg border border-white/5 text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {rank > 0 ? `#${rank}` : 'N/A'}
            </div>
            <div className="text-sm text-gray-400">Rank</div>
          </div>

          <div className="glass-dark p-4 rounded-lg border border-white/5 text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">
              {averageROI ? `${(Number(averageROI) / 100).toFixed(1)}%` : '0%'}
            </div>
            <div className="text-sm text-gray-400">Avg ROI</div>
          </div>

          <div className="glass-dark p-4 rounded-lg border border-white/5 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">
              ${totalTVL ? (Number(totalTVL) / 1000).toFixed(1) + 'K' : '0'}
            </div>
            <div className="text-sm text-gray-400">Total TVL</div>
          </div>

          <div className="glass-dark p-4 rounded-lg border border-white/5 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">
              {vaultCount?.toString() || '0'}
            </div>
            <div className="text-sm text-gray-400">Vaults</div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🌟</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Not a Strategist Yet</h3>
          <p className="text-gray-400 mb-4">
            Create your first vault to become a registered strategist and mint your NFT badge
          </p>
        </div>
      )}
    </motion.div>
  )
}