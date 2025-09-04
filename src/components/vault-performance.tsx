'use client'

import { useVault } from '@/hooks/useVaults'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts'

interface VaultPerformanceProps {
  vaultId: string
}

// Mock performance data (would come from blockchain events in production)
const mockPerformanceData = [
  { timestamp: '2024-01-01', value: 1000, roi: 0 },
  { timestamp: '2024-01-08', value: 1050, roi: 5.0 },
  { timestamp: '2024-01-15', value: 1120, roi: 12.0 },
  { timestamp: '2024-01-22', value: 1180, roi: 18.0 },
  { timestamp: '2024-01-29', value: 1250, roi: 25.0 },
  { timestamp: '2024-02-05', value: 1320, roi: 32.0 },
  { timestamp: '2024-02-12', value: 1400, roi: 40.0 },
  { timestamp: '2024-02-19', value: 1450, roi: 45.0 },
  { timestamp: '2024-02-26', value: 1520, roi: 52.0 },
  { timestamp: '2024-03-04', value: 1600, roi: 60.0 },
]

export function VaultPerformance({ vaultId }: VaultPerformanceProps) {
  const { vault, isLoading } = useVault(vaultId)

  if (isLoading) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
        <div className="h-6 bg-white/10 rounded mb-4"></div>
        <div className="h-64 bg-white/10 rounded"></div>
      </div>
    )
  }

  if (!vault) {
    return (
      <div className="glass p-6 rounded-xl border border-white/10 text-center">
        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">❌</span>
        </div>
        <h3 className="text-lg font-semibold mb-2">Performance Data Unavailable</h3>
        <p className="text-gray-400">Performance data is not available for this vault.</p>
      </div>
    )
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass p-3 rounded-lg border border-white/10">
          <p className="text-sm text-gray-400">{`Date: ${label}`}</p>
          <p className="text-sm text-cyan-400">{`Value: $${payload[0].value.toLocaleString()}`}</p>
          <p className="text-sm text-green-400">{`ROI: ${payload[1]?.value?.toFixed(1)}%`}</p>
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-6 rounded-xl border border-white/10"
    >
      <h3 className="text-lg font-semibold mb-6">Performance Overview</h3>

      {/* TVL Growth Chart */}
      <div className="mb-8">
        <h4 className="text-sm font-medium text-gray-400 mb-4">Total Value Locked (TVL)</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="timestamp"
                stroke="#9CA3AF"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9CA3AF"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#06b6d4"
                fill="url(#colorValue)"
                strokeWidth={2}
              />
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ROI Chart */}
      <div>
        <h4 className="text-sm font-medium text-gray-400 mb-4">Return on Investment (ROI)</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="timestamp"
                stroke="#9CA3AF"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9CA3AF"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="roi"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-green-400 mb-1">
            {vault.roi ? `${vault.roi.toFixed(1)}%` : '0%'}
          </div>
          <div className="text-sm text-gray-400">Current ROI</div>
        </div>

        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-cyan-400 mb-1">
            {vault.apy ? `${vault.apy.toFixed(1)}%` : '0%'}
          </div>
          <div className="text-sm text-gray-400">Current APY</div>
        </div>

        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-purple-400 mb-1">
            ${vault.totalDeposits ? (vault.totalDeposits / 1000).toFixed(1) + 'K' : '0'}
          </div>
          <div className="text-sm text-gray-400">Total Deposits</div>
        </div>

        <div className="glass-dark p-4 rounded-lg border border-white/5">
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            ${vault.totalWithdrawals ? (vault.totalWithdrawals / 1000).toFixed(1) + 'K' : '0'}
          </div>
          <div className="text-sm text-gray-400">Total Withdrawals</div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
        <p className="text-xs text-yellow-400 text-center">
          📊 Performance data is simulated for demonstration purposes. Real blockchain data integration coming soon.
        </p>
      </div>
    </motion.div>
  )
}