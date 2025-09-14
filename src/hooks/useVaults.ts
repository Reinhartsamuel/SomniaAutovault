'use client'

import { useReadContract, useReadContracts } from 'wagmi'
import { VaultFactoryAbi } from '@/lib/abis/VaultFactoryAbi'
import { VaultAbi } from '@/lib/abis/VaultAbi'
import { StrategyRegistryAbi } from '@/lib/abis/StrategyRegistryAbi'
import { useMemo } from 'react'

export interface VaultData {
  address: string
  name: string
  strategist: string
  depositToken: string
  strategistFee: number
  createdAt: number
  totalDeposits: number
  totalWithdrawals: number
  tvl?: number
  apy?: number
  pricePerShare?: number
  roi?: number
}

export function useVaults() {
  const { data: allVaults, isLoading: isLoadingVaults } = useReadContract({
    address: process.env.NEXT_PUBLIC_VAULT_FACTORY_ADDRESS as `0x${string}`,
    abi: VaultFactoryAbi,
    functionName: 'getAllVaults',
    query: {
      refetchInterval: 30000,
    },
  });
  console.log(allVaults, 'allVaults')

  const vaultContracts = useMemo(() => {
    if (!allVaults) return []

    return allVaults.map((vaultAddress) => [
      {
        address: vaultAddress,
        abi: VaultAbi,
        functionName: 'getVaultStats',
      },
      {
        address: process.env.NEXT_PUBLIC_VAULT_FACTORY_ADDRESS as `0x${string}`,
        abi: VaultFactoryAbi,
        functionName: 'getVaultStatistics',
        args: [vaultAddress],
      },
    ]).flat()
  }, [allVaults])

  const { data: vaultsData, isLoading: isLoadingVaultData } = useReadContracts({
    contracts: vaultContracts,
    query: {
      enabled: vaultContracts.length > 0,
    },
  })

  const processedVaults = useMemo(() => {
    if (!allVaults || !vaultsData) return []

    const vaults: VaultData[] = []

    for (let i = 0; i < allVaults.length; i++) {
      const vaultAddress = allVaults[i]
      const statsIndex = i * 2
      const infoIndex = i * 2 + 1

      const statsData = vaultsData[statsIndex]?.result as any
      const infoData = vaultsData[infoIndex]?.result as any

      if (statsData && infoData) {
        const [
          currentTVL,
          currentShares,
          currentAPY,
          nextCompoundTime
        ] = statsData

        const [
          totalDeposits,
          totalWithdrawals,
          createdAt,
          name,
          strategist
        ] = infoData

        // Calculate ROI (mock calculation for now)
        const roi = totalDeposits > 0
          ? ((Number(currentTVL) - Number(totalDeposits) + Number(totalWithdrawals)) / Number(totalDeposits)) * 100
          : 0

        vaults.push({
          address: vaultAddress,
          name: name || `Vault ${i + 1}`,
          strategist,
          depositToken: process.env.NEXT_PUBLIC_DEFAULT_DEPOSIT_TOKEN_ADDRESS || '',
          strategistFee: 500, // Default 5%
          createdAt: Number(createdAt),
          totalDeposits: Number(totalDeposits),
          totalWithdrawals: Number(totalWithdrawals),
          tvl: Number(currentTVL),
          apy: Number(currentAPY) / 100, // Convert from basis points to percentage
          pricePerShare: Number(currentShares) > 0
            ? (Number(currentTVL) * 1e18) / Number(currentShares)
            : 1e18,
          roi,
        })
      }
    }

    return vaults
  }, [allVaults, vaultsData])

  return {
    vaults: processedVaults,
    isLoading: isLoadingVaults || isLoadingVaultData,
    totalVaults: processedVaults.length,
  }
}

export function useVault(vaultAddress?: string) {
  const { data: vaultStats, isLoading: isLoadingStats } = useReadContract({
    address: vaultAddress as `0x${string}`,
    abi: VaultAbi,
    functionName: 'getVaultStats',
    query: {
      enabled: !!vaultAddress,
      refetchInterval: 15000,
    },
  })

  const { data: vaultInfo, isLoading: isLoadingInfo } = useReadContract({
    address: process.env.NEXT_PUBLIC_VAULT_FACTORY_ADDRESS as `0x${string}`,
    abi: VaultFactoryAbi,
    functionName: 'getVaultStatistics',
    args: [vaultAddress as `0x${string}`],
    query: {
      enabled: !!vaultAddress,
    },
  })

  const vaultData = useMemo(() => {
    if (!vaultStats || !vaultInfo) return null

    const [
      currentTVL,
      currentShares,
      currentAPY,
      nextCompoundTime
    ] = vaultStats as any

    const [
      totalDeposits,
      totalWithdrawals,
      createdAt,
      name,
      strategist
    ] = vaultInfo as any

    const roi = totalDeposits > 0
      ? ((Number(currentTVL) - Number(totalDeposits) + Number(totalWithdrawals)) / Number(totalDeposits)) * 100
      : 0

    return {
      address: vaultAddress!,
      name: name || 'Unknown Vault',
      strategist,
      depositToken: process.env.NEXT_PUBLIC_DEFAULT_DEPOSIT_TOKEN_ADDRESS || '',
      strategistFee: 500,
      createdAt: Number(createdAt),
      totalDeposits: Number(totalDeposits),
      totalWithdrawals: Number(totalWithdrawals),
      tvl: Number(currentTVL),
      apy: Number(currentAPY) / 100,
      pricePerShare: Number(currentShares) > 0
        ? (Number(currentTVL) * 1e18) / Number(currentShares)
        : 1e18,
      roi,
      nextCompoundTime: Number(nextCompoundTime),
      currentShares: Number(currentShares),
    }
  }, [vaultAddress, vaultStats, vaultInfo])

  return {
    vault: vaultData,
    isLoading: isLoadingStats || isLoadingInfo,
  }
}
