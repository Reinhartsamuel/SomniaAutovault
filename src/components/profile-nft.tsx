'use client'

import { useAccount, useReadContract } from 'wagmi'
import { StrategistNFTAbi } from '@/lib/abis/StrategistNFTAbi'
import { motion } from 'framer-motion'
import Image from 'next/image'

export function ProfileNFT() {
  const { address, isConnected } = useAccount()

  const { data: tokenId, isLoading: isLoadingTokenId } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGIST_NFT_ADDRESS as `0x${string}`,
    abi: StrategistNFTAbi,
    functionName: 'strategistToTokenId',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })

  const { data: nftData, isLoading: isLoadingNFTData } = useReadContract({
    address: process.env.NEXT_PUBLIC_STRATEGIST_NFT_ADDRESS as `0x${string}`,
    abi: StrategistNFTAbi,
    functionName: 'getStrategistData',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address && !!tokenId,
    },
  })

  if (!isConnected) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Strategist NFT</h3>
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔒</span>
          </div>
          <p className="text-gray-400 text-sm">Connect wallet to view NFT</p>
        </div>
      </div>
    )
  }

  if (isLoadingTokenId || isLoadingNFTData) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Strategist NFT</h3>
        <div className="aspect-square bg-white/10 rounded-lg animate-pulse mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-white/10 rounded"></div>
          <div className="h-4 bg-white/10 rounded w-2/3"></div>
        </div>
      </div>
    )
  }

  if (!tokenId || tokenId === BigInt(0)) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Strategist NFT</h3>
        <div className="text-center">
          <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎨</span>
          </div>
          <h4 className="text-md font-semibold mb-2">No NFT Yet</h4>
          <p className="text-gray-400 text-sm mb-4">
            Create your first vault to mint your exclusive Strategist NFT
          </p>
        </div>
      </div>
    )
  }

  const hasNFT = nftData && nftData.vaultCount > 0
  const totalROI = nftData?.totalROI || 0
  const vaultCount = nftData?.vaultCount || 0
  const totalTVL = nftData?.totalTVL || 0

  const getNFTTier = (roi: bigint) => {
    const roiValue = Number(roi) / 100
    if (roiValue > 20) return { name: 'Diamond', color: 'from-blue-400 to-cyan-400', emoji: '💎' }
    if (roiValue > 10) return { name: 'Gold', color: 'from-yellow-400 to-orange-400', emoji: '🥇' }
    if (roiValue > 5) return { name: 'Silver', color: 'from-gray-300 to-gray-400', emoji: '🥈' }
    return { name: 'Bronze', color: 'from-orange-400 to-red-400', emoji: '🥉' }
  }

  const tier = getNFTTier(totalROI || BigInt(0))
  const averageROI = Number(vaultCount) > 0 ? Number(totalROI || 0) / Number(vaultCount) / 100 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-6 rounded-xl border border-white/10"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <span className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs text-white mr-2">
          🎨
        </span>
        Strategist NFT
      </h3>

      {/* NFT Card */}
      <div className={`bg-gradient-to-r ${tier.color} p-1 rounded-xl mb-4`}>
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <div className="text-4xl mb-2">{tier.emoji}</div>
          <h4 className="text-lg font-bold mb-1">{tier.name} Tier</h4>
          <p className="text-sm text-gray-400">Strategist #{tokenId.toString()}</p>
        </div>
      </div>

      {/* NFT Details */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Tier:</span>
          <span className="font-semibold">{tier.name}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Token ID:</span>
          <span className="font-mono">#{tokenId.toString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Avg ROI:</span>
          <span className="font-semibold text-green-400">{averageROI.toFixed(1)}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Vaults:</span>
          <span className="font-semibold">{vaultCount.toString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Total TVL:</span>
          <span className="font-semibold">${(Number(totalTVL) / 1000).toFixed(1)}K</span>
        </div>
      </div>

      {/* View on Explorer */}
      <div className="mt-4">
        <a
          href={`${process.env.NEXT_PUBLIC_ARBSEPOLIA_EXPLORER_URL}/token/${process.env.NEXT_PUBLIC_STRATEGIST_NFT_ADDRESS}?a=${tokenId.toString()}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-2 text-center bg-white/5 border border-white/10 rounded-lg text-sm text-gray-400 hover:text-white hover:border-cyan-400/30 transition-all duration-300"
        >
          View on Explorer ↗
        </a>
      </div>

      {/* NFT Benefits */}
      <div className="mt-4 p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
        <h4 className="text-sm font-semibold text-cyan-400 mb-2">NFT Benefits</h4>
        <ul className="text-xs text-cyan-400 space-y-1">
          <li>• Exclusive strategist identity</li>
          <li>• On-chain reputation proof</li>
          <li>• Leaderboard eligibility</li>
          <li>• Community recognition</li>
        </ul>
      </div>

      {/* Upgrade Info */}
      {tier.name !== 'Diamond' && (
        <div className="mt-3 p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
          <p className="text-xs text-purple-400 text-center">
            Maintain {tier.name === 'Bronze' ? '5%' : tier.name === 'Silver' ? '10%' : '20%'}+ ROI to upgrade tier
          </p>
        </div>
      )}
    </motion.div>
  )
}
