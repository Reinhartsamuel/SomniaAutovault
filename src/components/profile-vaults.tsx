'use client'

import { useAccount, useReadContract, useReadContracts } from 'wagmi'
import { VaultFactoryAbi } from '@/lib/abis/VaultFactoryAbi'
import { VaultAbi } from '@/lib/abis/VaultAbi'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'

export function ProfileVaults() {
  const { address, isConnected } = useAccount()

  const { data: vaultAddresses, isLoading: isLoadingVaults } = useReadContract({
    address: process.env.NEXT_PUBLIC_VAULT_FACTORY_ADDRESS as `0x${string}`,
    abi: VaultFactoryAbi,
    functionName: 'getVaultsByStrategist',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address,
    },
  })

  const vaultContracts = vaultAddresses?.map(vaultAddress => ({
    address: vaultAddress,
    abi: VaultAbi,
    functionName: 'getVaultStats',
  })) || []

  const { data: vaultsData, isLoading: isLoadingVaultData } = useReadContracts({
    contracts: vaultContracts,
    query: {
      enabled: vaultContracts.length > 0,
    },
  })

  if (!isConnected) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10 text-center">
        <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🔒</span>
        </div>
        <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
        <p className="text-gray-400">Connect your wallet to view your vaults</p>
      </div>
    )
  }

  if (isLoadingVaults || isLoadingVaultData) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Your Vaults</h3>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 bg-white/10 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  const vaults = vaultAddresses?.map((vaultAddress, index) => {
    const vaultData = vaultsData?.[index]?.result as any
    return {
      address: vaultAddress,
      tvl: vaultData?.[0] || 0,
      shares: vaultData?.[1] || 0,
      apy: vaultData?.[2] ? Number(vaultData[2]) / 100 : 0,
      nextCompound: vaultData?.[3] || 0,
    }
  }) || []

  if (vaults.length === 0) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-4">Your Vaults</h3>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🏦</span>
          </div>
          <h4 className="text-lg font-semibold mb-2">No Vaults Created</h4>
          <p className="text-gray-400 mb-4">
            You haven't created any strategy vaults yet
          </p>
          <Link
            href="/create-vault"
            className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white hover:from-cyan-600 hover:to-purple-600 transition-all duration-300"
          >
            Create Your First Vault
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="glass p-6 rounded-xl border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Your Vaults ({vaults.length})</h3>
        <Link
          href="/create-vault"
          className="px-4 py-2 bg-cyan-500/20 text-cyan-400 text-sm rounded-lg hover:bg-cyan-500/30 transition-colors"
        >
          + New Vault
        </Link>
      </div>

      <div className="space-y-4">
        {vaults.map((vault, index) => (
          <motion.div
            key={vault.address}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="p-4 rounded-lg border border-white/5 hover:border-cyan-400/20 transition-all duration-300 group"
          >
            <Link href={`/vault/${vault.address}`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
                    Vault {index + 1}
                  </h4>
                  <p className="text-sm text-gray-400 font-mono">
                    {vault.address.slice(0, 8)}...{vault.address.slice(-6)}
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-green-400">
                    ${(Number(vault.tvl) / 1000).toFixed(1)}K
                  </div>
                  <div className="text-sm text-gray-400">TVL</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                <div>
                  <div className="text-cyan-400 font-semibold">
                    {vault.apy.toFixed(1)}%
                  </div>
                  <div className="text-gray-400">APY</div>
                </div>
                <div>
                  <div className="font-semibold">
                    {(Number(vault.shares) / 1000).toFixed(1)}K
                  </div>
                  <div className="text-gray-400">Shares</div>
                </div>
                <div>
                  <div className="font-semibold">
                    {vault.nextCompound ? formatDistanceToNow(new Date(Number(vault.nextCompound) * 1000), { addSuffix: true }) : 'Soon'}
                  </div>
                  <div className="text-gray-400">Next Compound</div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-3 bg-white/5 rounded-lg border border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Total TVL Across Vaults:</span>
          <span className="font-semibold">
            ${(vaults.reduce((sum, vault) => sum + Number(vault.tvl), 0) / 1000).toFixed(1)}K
          </span>
        </div>
      </div>
    </div>
  )
}