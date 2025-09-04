import Link from 'next/link'
import { VaultGrid } from '@/components/vault-grid'
import { HeroSection } from '@/components/hero-section'
import { StatsSection } from '@/components/stats-section'
import { LeaderboardPreview } from '@/components/leaderboard-preview'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-pink-500 rounded-full mix-blend-soft-light filter blur-xl opacity-10 animate-float"></div>
      </div>

      <div className="relative z-10">
        <HeroSection />
        
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Featured Vaults
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Discover high-yield strategies from top-performing strategists on Somnia
              </p>
            </div>
            <VaultGrid />
          </div>
        </section>

        <StatsSection />
        
        <LeaderboardPreview />
        
        <section className="py-20 bg-black bg-opacity-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Ready to Start Earning?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/vaults"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
              >
                Explore All Vaults
              </Link>
              <Link
                href="/create-vault"
                className="px-8 py-4 border border-cyan-400 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-300"
              >
                Create Your Vault
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}