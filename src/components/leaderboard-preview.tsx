'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

const topStrategists = [
  {
    rank: 1,
    name: 'CryptoAlpha',
    address: '0x742d35Cc...1a3f',
    roi: 18.9,
    vaults: 3,
    tvl: 312000,
    badge: '🏆 Champion'
  },
  {
    rank: 2,
    name: 'YieldMaster',
    address: '0x8a3b91Cc...9c2d',
    roi: 15.7,
    vaults: 2,
    tvl: 245000,
    badge: '🚀 Rising Star'
  },
  {
    rank: 3,
    name: 'DeFiSage',
    address: '0x3c7f89Cc...e4a1',
    roi: 12.3,
    vaults: 4,
    tvl: 187000,
    badge: '📈 Consistent'
  }
]

export function LeaderboardPreview() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Top Strategists
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the most successful strategists in the Somnia ecosystem
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-xl border border-white/10 p-6 backdrop-blur-sm">
            <div className="grid grid-cols-5 gap-4 text-sm text-gray-400 mb-4 px-4 py-2 border-b border-white/10">
              <div>Rank</div>
              <div className="col-span-2">Strategist</div>
              <div>ROI</div>
              <div className="text-right">TVL</div>
            </div>

            {topStrategists.map((strategist, index) => (
              <motion.div
                key={strategist.rank}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-5 gap-4 items-center p-4 rounded-lg hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {strategist.rank}
                  </div>
                </div>

                <div className="col-span-2">
                  <div className="font-semibold group-hover:text-purple-400 transition-colors">
                    {strategist.name}
                  </div>
                  <div className="text-sm text-gray-400">
                    {strategist.address}
                  </div>
                  {strategist.badge && (
                    <div className="inline-block mt-1 px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full border border-purple-400/30">
                      {strategist.badge}
                    </div>
                  )}
                </div>

                <div className="text-green-400 font-semibold">
                  +{strategist.roi}%
                </div>

                <div className="text-right">
                  <div className="font-semibold">${strategist.tvl.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">{strategist.vaults} vaults</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link
              href="/leaderboard"
              className="inline-flex items-center px-6 py-3 border border-purple-400 text-purple-400 rounded-lg font-semibold hover:bg-purple-400 hover:text-black transition-all duration-300 group"
            >
              View Full Leaderboard
              <svg
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
