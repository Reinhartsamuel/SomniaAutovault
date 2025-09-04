'use client'

import { useState, useEffect } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { VaultFactoryAbi } from '@/lib/abis/VaultFactoryAbi'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { parseEventLogs } from 'viem'
import { getEventSelector } from 'viem'

export function CreateVaultForm() {
  const [vaultName, setVaultName] = useState('')
  const [strategistFee, setStrategistFee] = useState('5') // Default 5%
  const [isCreating, setIsCreating] = useState(false)
  const [createdVaultAddress, setCreatedVaultAddress] = useState<string | null>(null)
  const { isConnected, address } = useAccount()
  const router = useRouter()

  const { writeContract: createVault, data: txHash, isPending: isCreatingVault, error: writeError } = useWriteContract()
  const { isLoading: isConfirming, data: txReceipt, error: receiptError } = useWaitForTransactionReceipt({
    hash: txHash,
    confirmations: 1,
    onSuccess: (receipt:any) => {
      console.log('=== TRANSACTION RECEIPT DETAILS ===');
      console.log('Transaction receipt:', receipt);
      console.log('Transaction hash:', receipt.transactionHash);
      console.log('Block number:', receipt.blockNumber);
      console.log('Block hash:', receipt.blockHash);
      console.log('From address:', receipt.from);
      console.log('To address:', receipt.to);
      console.log('Gas used:', receipt.gasUsed.toString());
      console.log('Cumulative gas used:', receipt.cumulativeGasUsed.toString());
      console.log('Effective gas price:', receipt.effectiveGasPrice?.toString());
      console.log('Transaction status:', receipt.status);
      console.log('Transaction type:', receipt.type);
      console.log('Logs count:', receipt.logs.length);

      // Log each individual log
      receipt.logs.forEach((log: any, index: number) => {
        console.log(`\n--- Log ${index + 1} ---`);
        console.log('Address:', log.address);
        console.log('Topics:', log.topics);
        console.log('Data:', log.data);
        console.log('Block number:', log.blockNumber);
        console.log('Transaction hash:', log.transactionHash);
        console.log('Log index:', log.logIndex);
        console.log('Transaction index:', log.transactionIndex);
        console.log('Removed:', log.removed);
      });

      console.log('=== END TRANSACTION RECEIPT ===');
    }
  })

  const handleCreateVault = async () => {
    console.log('Creating vault...')
    if (!vaultName.trim() || !isConnected) return console.error('Invalid input')

    // Log ABI event signatures for debugging
    console.log('=== ABI EVENT SIGNATURES ===');
    try {
      const vaultCreatedSelector = getEventSelector('VaultCreated(address,address,address,uint256,string)');
      console.log('VaultCreated event selector:', vaultCreatedSelector);

      // Log all events from the ABI to see what's available
      VaultFactoryAbi.forEach((item: any) => {
        if (item.type === 'event') {
          const selector = getEventSelector(`${item.name}(${item.inputs?.map((i: any) => i.type).join(',') || ''})`);
          console.log(`Event: ${item.name}, Selector: ${selector}`);
        }
      });
    } catch (error) {
      console.error('Error calculating event selectors:', error);
    }
    console.log('=== END ABI EVENT SIGNATURES ===');

    try {
      setIsCreating(true)
      setCreatedVaultAddress(null)

      console.log('Creating vault with parameters:');
      console.log('Vault name:', vaultName.trim());
      console.log('Deposit token:', process.env.NEXT_PUBLIC_DEFAULT_DEPOSIT_TOKEN_ADDRESS);
      console.log('Strategist fee:', Number(strategistFee) * 100, 'basis points');

      const result = await createVault({
        address: process.env.NEXT_PUBLIC_VAULT_FACTORY_ADDRESS as `0x${string}`,
        abi: VaultFactoryAbi,
        functionName: 'createVault',
        args: [
          vaultName.trim(),
          process.env.NEXT_PUBLIC_DEFAULT_DEPOSIT_TOKEN_ADDRESS as `0x${string}`,
          BigInt(Number(strategistFee) * 100) // Convert percentage to basis points
        ],
      });

      console.log('Contract write initiated, transaction hash:', result);
    } catch (error) {
      console.error('Create vault error:', error)
      setIsCreating(false)
    }
  }

  const handleResetForm = () => {
    setVaultName('')
    setStrategistFee('5')
    setCreatedVaultAddress(null)
  }

  // Extract vault address from transaction receipt
  const vaultAddress = txReceipt ? (() => {
    try {
      console.log('=== PARSING VAULT CREATED EVENT ===');
      console.log('Attempting to parse VaultCreated event from logs...');
      console.log('Total logs in receipt:', txReceipt.logs.length);

      // Log all event signatures to help identify the correct event
      console.log('All event topics (first topic is event signature):');
      txReceipt.logs.forEach((log: any, index: number) => {
        console.log(`Log ${index}:`, log.topics[0]);
      });

      const logs = parseEventLogs({
        abi: VaultFactoryAbi,
        logs: txReceipt.logs,
        eventName: 'VaultCreated'
      })

      console.log('Parsed VaultCreated events:', logs.length)

      if (logs.length > 0) {
        const vaultAddress = logs[0].args.vaultAddress
        console.log('✅ Vault address extracted:', vaultAddress);
        console.log('Full event args:', logs[0].args);
        console.log('Event name:', logs[0].eventName);
        console.log('Event signature:', logs[0].topics[0]);
        return vaultAddress
      } else {
        console.log('❌ No VaultCreated events found in transaction logs');
        console.log('Available event signatures (first topics):');
        txReceipt.logs.forEach((log: any, index: number) => {
          console.log(`Log ${index}: ${log.topics[0]}`);
        });

        // Try to parse all events to see what's available
        try {
          const allEvents = parseEventLogs({
            abi: VaultFactoryAbi,
            logs: txReceipt.logs
          });
          console.log('All parseable events:', allEvents);
        } catch (parseError) {
          console.log('Error parsing all events:', parseError);
        }
      }
    } catch (error) {
      console.error('Error parsing vault creation event:', error)
      console.error('Error details:', error)
    }
    return null
  })() : null

  // Check for errors
  const hasError = writeError || receiptError
  const errorMessage = writeError?.message || receiptError?.message

  if (writeError) {
    console.error('Write contract error:', writeError)
  }
  if (receiptError) {
    console.error('Transaction receipt error:', receiptError)
  }

  const isProcessing = isCreatingVault || isConfirming
  const isSuccess = txReceipt && !isProcessing && !hasError

  // Block explorer URL
  const blockExplorerUrl = process.env.NEXT_PUBLIC_SOMNIA_EXPLORER_URL || 'https://explorer.somnia.chain'
  const txUrl = txHash ? `${blockExplorerUrl}/tx/${txHash}` : null
  const vaultUrl = createdVaultAddress ? `${blockExplorerUrl}/address/${createdVaultAddress}` : null

  // Store vault address when successfully created
  useEffect(() => {
    if (vaultAddress && isSuccess) {
      setCreatedVaultAddress(vaultAddress)
    }
  }, [vaultAddress, isSuccess])

  if (!isConnected) {
    return (
      <div className="glass p-8 rounded-xl border border-white/10">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔒</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Connect Your Wallet</h3>
          <p className="text-gray-400 mb-6">
            Connect your wallet to create a strategy vault and become a registered strategist
          </p>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-8 rounded-xl border border-white/10"
    >
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        Create New Vault
      </h2>

      {/* Vault Name */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Vault Name *
        </label>
        <input
          type="text"
          placeholder="e.g., Alpha Yield Strategy"
          value={vaultName}
          onChange={(e) => setVaultName(e.target.value)}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          disabled={isProcessing}
        />
        <p className="text-xs text-gray-400 mt-1">
          Choose a descriptive name for your strategy vault
        </p>
      </div>

      {/* Strategist Fee */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Strategist Fee ({strategistFee}%)
        </label>
        <input
          type="range"
          min="1"
          max="10"
          step="0.5"
          value={strategistFee}
          onChange={(e) => setStrategistFee(e.target.value)}
          className="w-full accent-cyan-500"
          disabled={isProcessing}
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>1%</span>
          <span>10%</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">
          Percentage of yield that goes to you as the strategist
        </p>
      </div>

      {/* Deposit Token */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Deposit Token
        </label>
        <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-gray-400">
          USDC (Default)
        </div>
        <p className="text-xs text-gray-400 mt-1">
          Currently only USDC is supported for deposits
        </p>
      </div>

      {/* Create Button */}
      <motion.button
        whileHover={{ scale: isProcessing ? 1 : 1.02 }}
        whileTap={{ scale: isProcessing ? 1 : 0.98 }}
        onClick={handleCreateVault}
        disabled={!vaultName.trim() || isProcessing}
        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-200 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
      >
        {isProcessing ? (
          <div className="flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            Creating Vault...
          </div>
        ) : (
          'Create Strategy Vault'
        )}
      </motion.button>

      {/* Transaction Status */}
      {txHash && (
        <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-400">Transaction Status:</span>
            <span className={isProcessing ? 'text-yellow-400' : hasError ? 'text-red-400' : 'text-green-400'}>
              {isProcessing ? 'Confirming...' : hasError ? 'Failed ❌' : 'Confirmed ✅'}
            </span>
          </div>
          <div className="text-xs text-gray-400 break-all mb-2">
            TX: {txHash.slice(0, 16)}...
          </div>
          {txUrl && (
            <a
              href={txUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-cyan-400 hover:text-cyan-300 underline break-all"
            >
              View on Block Explorer ↗
            </a>
          )}
          {vaultAddress && (
            <div className="text-xs text-cyan-400 break-all mt-2">
              Vault: {vaultAddress.slice(0, 16)}...
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {hasError && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg"
        >
          <div className="flex items-center mb-2">
            <span className="text-red-400 text-lg mr-2">⚠️</span>
            <h4 className="text-red-400 font-semibold">Transaction Failed</h4>
          </div>
          <p className="text-red-400 text-sm break-all">
            {errorMessage || 'Unknown error occurred'}
          </p>
        </motion.div>
      )}

      {/* Success Message */}
      {isSuccess && createdVaultAddress && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg"
        >
          <div className="flex items-center mb-2">
            <span className="text-green-400 text-lg mr-2">🎉</span>
            <h4 className="text-green-400 font-semibold">Vault Created Successfully!</h4>
          </div>
          <p className="text-green-400 text-sm mb-3">
            Your strategy vault has been deployed on-chain. You are now a registered strategist!
          </p>
          <div className="mb-3 p-2 bg-green-500/10 rounded text-xs text-green-300 break-all">
            Vault Address: {createdVaultAddress}
          </div>
          {vaultUrl && (
            <a
              href={vaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block mb-3 text-xs text-cyan-400 hover:text-cyan-300 underline break-all"
            >
              View Vault on Block Explorer ↗
            </a>
          )}
          <div className="flex gap-2">
            <button
              onClick={() => router.push(`/vault/${createdVaultAddress}`)}
              className="flex-1 py-2 bg-green-500/20 text-green-400 rounded-lg font-medium hover:bg-green-500/30 transition-colors"
            >
              View My Vault
            </button>
            <button
              onClick={() => router.push('/vaults')}
              className="flex-1 py-2 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors"
            >
              View All Vaults
            </button>
            <button
              onClick={handleResetForm}
              className="flex-1 py-2 bg-blue-500/20 text-blue-400 rounded-lg font-medium hover:bg-blue-500/30 transition-colors"
            >
              Create Another
            </button>
          </div>
        </motion.div>
      )}

      {/* Cost Information */}
      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-400 mb-2">Gas Cost Estimate</h4>
        <ul className="text-xs text-blue-400 space-y-1">
          <li>• Vault deployment: ~0.001 ETH</li>
          <li>• Strategist NFT mint: ~0.0005 ETH</li>
          <li>• Total estimated: ~0.0015 ETH</li>
        </ul>
      </div>

      {/* Terms */}
      <div className="mt-4 text-xs text-gray-400">
        <p>
          By creating a vault, you agree to our terms of service and understand that:
        </p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li>You will receive the specified percentage of all generated yields</li>
          <li>Your performance will be publicly tracked and ranked</li>
          <li>You are responsible for managing your strategy's risk profile</li>
        </ul>
      </div>
    </motion.div>
  )
}
