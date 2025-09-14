'use client'
import { motion } from 'framer-motion'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useRouter } from 'next/navigation'

export function HeroSection() {
  const router = useRouter();
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full flex items-center justify-center"
          >
            <span className="text-4xl">🌀</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Somnia AutoVaults
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            On-chain strategy vaults with strategist clout, auto-compounding,
            and transparent performance tracking — built on Somnia
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <ConnectButton
              accountStatus="address"
              chainStatus="icon"
              showBalance={false}
            />

            <motion.button
              onClick={() => router.push('/vaults')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            >
              Explore Vaults
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="glass p-6 rounded-xl backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
            <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Transparent ROI</h3>
            <p className="text-gray-400">Real-time performance tracking with on-chain verification</p>
          </div>

          <div className="glass p-6 rounded-xl backdrop-blur-sm border border-white/10 hover:border-purple-400/30 transition-all duration-300">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🏆</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Strategist Clout</h3>
            <p className="text-gray-400">Build on-chain reputation with verified performance history</p>
          </div>

          <div className="glass p-6 rounded-xl backdrop-blur-sm border border-white/10 hover:border-pink-400/30 transition-all duration-300">
            <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Auto-Compounding</h3>
            <p className="text-gray-400">Maximize yields with automated compounding strategies</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
