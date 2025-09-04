'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { VaultAbi } from '@/lib/abis/VaultAbi'
import { motion } from 'framer-motion'
import { formatUnits, parseUnits } from 'viem'

interface VaultActionsProps {
  vaultId: string
}

type ActionType = 'deposit' | 'withdraw'

export function VaultActions({ vaultId }: VaultActionsProps) {
  const [activeTab, setActiveTab] = useState<ActionType>('deposit')
  const [amount, setAmount] = useState('')
  const [isApproving, setIsApproving] = useState(false)
  const { isConnected, address } = useAccount()

  const { writeContract: deposit, data: depositHash, isPending: isDepositing } = useWriteContract()
  const { writeContract: withdraw, data: withdrawHash, isPending: isWithdrawing } = useWriteContract()

  const { isLoading: isDepositConfirming } = useWaitForTransactionReceipt({ hash: depositHash })
  const { isLoading: isWithdrawConfirming } = useWaitForTransactionReceipt({ hash: withdrawHash })

  const handleDeposit = async () => {
    if (!amount || !isConnected) return

    try {
      const amountWei = parseUnits(amount, 18) // Assuming 18 decimals
      
      deposit({
        address: vaultId as `0x${string}`,
        abi: VaultAbi,
        functionName: 'deposit',
        args: [amountWei],
      })
    } catch (error) {
      console.error('Deposit error:', error)
    }
  }

  const handleWithdraw = async () => {
    if (!amount || !isConnected) return

    try {
      const sharesAmount = parseUnits(amount, 18) // Assuming shares use 18 decimals
      
      withdraw({
        address: vaultId as `0x${string}`,
        abi: VaultAbi,
        functionName: 'withdraw',
        args: [sharesAmount],
      })
    } catch (error) {
      console.error('Withdraw error:', error)
    }
  }

  const handleMax = () => {
    // For demo purposes, set a reasonable max amount
    setAmount('1000')
  }

  const isProcessing = isDepositing || isWithdrawing || isDepositConfirming || isWithdrawConfirming

  if (!isConnected) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔒</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
          <p className="text-gray-400 text-sm mb-4">
            Connect your wallet to deposit or withdraw from this vault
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
      className="glass p-6 rounded-xl border border-white/10"
    >
      {/* Tab Navigation */}
      <div className="flex border-b border-white/10 mb-6">
        <button
          onClick={() => setActiveTab('deposit')}
          className={`flex-1 py-3 text-center font-semibold transition-colors ${
            activeTab === 'deposit'
              ? 'text-cyan-400 border-b-2 border-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Deposit
        </button>
        <button
          onClick={() => setActiveTab('withdraw')}
          className={`flex-1 py-3 text-center font-semibold transition-colors ${
            activeTab === 'withdraw'
              ? 'text-cyan-400 border-b-2 border-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Withdraw
        </button>
      </div>

      {/* Amount Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {activeTab === 'deposit' ? 'Amount to Deposit' : 'Amount to Withdraw'}
        </label>
        <div className="relative">
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent pr-20"
            disabled={isProcessing}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
            <span className="text-gray-400 text-sm">USDC</span>
            <button
              onClick={handleMax}
              className="px-2 py-1 text-xs bg-cyan-500/20 text-cyan-400 rounded hover:bg-cyan-500/30 transition-colors"
              disabled={isProcessing}
            >
              MAX
            </button>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <motion.button
        whileHover={{ scale: isProcessing ? 1 : 1.02 }}
        whileTap={{ scale: isProcessing ? 1 : 0.98 }}
        onClick={activeTab === 'deposit' ? handleDeposit : handleWithdraw}
        disabled={!amount || isProcessing}
        className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
          isProcessing
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
            : activeTab === 'deposit'
            ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:shadow-lg hover:shadow-cyan-500/25'
            : 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg hover:shadow-orange-500/25'
        }`}
      >
        {isProcessing ? (
          <div className="flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            Processing...
          </div>
        ) : (
          activeTab === 'deposit' ? 'Deposit USDC' : 'Withdraw USDC'
        )}
      </motion.button>

      {/* Transaction Status */}
      {(depositHash || withdrawHash) && (
        <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">
              {activeTab === 'deposit' ? 'Deposit' : 'Withdraw'} Status:
            </span>
            <span className={isProcessing ? 'text-yellow-400' : 'text-green-400'}>
              {isProcessing ? 'Confirming...' : 'Confirmed ✅'}
            </span>
          </div>
          {(depositHash || withdrawHash) && (
            <div className="mt-2 text-xs text-gray-400 break-all">
              TX: {(depositHash || withdrawHash)?.slice(0, 16)}...
            </div>
          )}
        </div>
      )}

      {/* Info Section */}
      <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
        <h4 className="text-sm font-semibold text-gray-300 mb-2">Important Information</h4>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Minimum deposit: 10 USDC</li>
          <li>• No withdrawal fees</li>
          <li>• Funds are auto-compounded daily</li>
          <li>• Strategist fee: 5% of yields</li>
        </ul>
      </div>

      {/* Balance Summary */}
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="text-center">
          <div className="text-gray-400">Your Balance</div>
          <div className="font-semibold">1,250 USDC</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400">Vault Balance</div>
          <div className="font-semibold">45.2K USDC</div>
        </div>
      </div>
    </motion.div>
  )
}