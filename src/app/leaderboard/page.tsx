import { Suspense } from 'react'
import Link from 'next/link'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { LeaderboardTable } from '@/components/leaderboard-table'
import { LeaderboardStats } from '@/components/leaderboard-stats'

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-pink-500 rounded-full mix-blend-soft-light filter blur-xl opacity-10 animate-float"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                🌀 Somnia AutoVaults
              </Link>
              
              <div className="flex items-center gap-4">
                <nav className="hidden md:flex items-center gap-6">
                  <Link href="/vaults" className="text-gray-300 hover:text-white transition-colors">Vaults</Link>
                  <Link href="/leaderboard" className="text-cyan-400 font-semibold">Leaderboard</Link>
                  <Link href="/create-vault" className="text-gray-300 hover:text-white transition-colors">Create Vault</Link>
                </nav>
                <ConnectButton 
                  accountStatus="address"
                  chainStatus="icon"
                  showBalance={false}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Top Strategists
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Discover the most successful strategists based on their on-chain performance and ROI
              </p>
            </div>

            {/* Leaderboard Stats */}
            <Suspense fallback={
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-6 bg-white/10 rounded mb-2"></div>
                    <div className="h-8 bg-white/10 rounded"></div>
                  </div>
                ))}
              </div>
            }>
              <LeaderboardStats />
            </Suspense>

            {/* Leaderboard Table */}
            <Suspense fallback={
              <div className="glass rounded-xl border border-white/10 overflow-hidden animate-pulse">
                <div className="p-6 border-b border-white/10">
                  <div className="h-6 bg-white/10 rounded w-1/4"></div>
                </div>
                <div className="p-6 space-y-4">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-white/10 rounded-full"></div>
                        <div className="h-4 bg-white/10 rounded w-32"></div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="h-4 bg-white/10 rounded w-16"></div>
                        <div className="h-4 bg-white/10 rounded w-16"></div>
                        <div className="h-4 bg-white/10 rounded w-16"></div>
                        <div className="h-4 bg-white/10 rounded w-16"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            }>
              <LeaderboardTable />
            </Suspense>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="glass p-8 rounded-xl border border-white/10">
                <h2 className="text-2xl font-bold mb-4">Ready to Join the Leaderboard?</h2>
                <p className="text-gray-300 mb-6">
                  Create your first strategy vault and start building your on-chain reputation
                </p>
                <Link
                  href="/create-vault"
                  className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
                >
                  Create Your Vault
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}