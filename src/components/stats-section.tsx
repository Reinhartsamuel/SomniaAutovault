"use client"

import { motion } from 'framer-motion'

const stats = [
  { label: 'Total Value Locked', value: '$2.4M', change: '+12.5%' },
  { label: 'Active Vaults', value: '42', change: '+8' },
  { label: 'Strategists', value: '28', change: '+5' },
  { label: 'Avg. APY', value: '14.2%', change: '+2.1%' }
]

export function StatsSection() {
  return (
    <section className="py-20 bg-black bg-opacity-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Ecosystem Growth
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real-time metrics showing the growth of the Somnia AutoVaults ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="glass p-8 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <div className="w-12 h-12 bg-black bg-opacity-20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">📊</span>
                  </div>
                </motion.div>
                
                <h3 className="text-3xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  {stat.value}
                </h3>
                <p className="text-gray-400 mb-3">{stat.label}</p>
                <div className="inline-flex items-center px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full border border-green-400/30">
                  <span className="mr-1">↑</span>
                  {stat.change}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center px-6 py-3 bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-400/30">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse"></span>
            Live on Somnia Testnet
          </div>
        </motion.div>
      </div>
    </section>
  )
}