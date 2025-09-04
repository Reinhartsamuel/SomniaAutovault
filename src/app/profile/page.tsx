import { Suspense } from 'react'
import Link from 'next/link'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { ProfileHeader } from '@/components/profile-header'
import { ProfileVaults } from '@/components/profile-vaults'
import { ProfileStats } from '@/components/profile-stats'
import { ProfileNFT } from '@/components/profile-nft'

export default function ProfilePage() {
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
                  <Link href="/leaderboard" className="text-gray-300 hover:text-white transition-colors">Leaderboard</Link>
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
            {/* Profile Header */}
            <Suspense fallback={
              <div className="glass p-8 rounded-xl border border-white/10 mb-8 animate-pulse">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-20 h-20 bg-white/10 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-8 bg-white/10 rounded mb-2 w-1/2"></div>
                    <div className="h-4 bg-white/10 rounded w-1/3"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-20 bg-white/10 rounded"></div>
                  ))}
                </div>
              </div>
            }>
              <ProfileHeader />
            </Suspense>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Stats and NFT */}
              <div className="lg:col-span-1 space-y-6">
                {/* Profile Stats */}
                <Suspense fallback={
                  <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-6 bg-white/10 rounded mb-4"></div>
                    <div className="space-y-3">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-4 bg-white/10 rounded"></div>
                      ))}
                    </div>
                  </div>
                }>
                  <ProfileStats />
                </Suspense>

                {/* Strategist NFT */}
                <Suspense fallback={
                  <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-6 bg-white/10 rounded mb-4"></div>
                    <div className="aspect-square bg-white/10 rounded-lg"></div>
                  </div>
                }>
                  <ProfileNFT />
                </Suspense>
              </div>

              {/* Right Column - Vaults */}
              <div className="lg:col-span-2">
                <Suspense fallback={
                  <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-6 bg-white/10 rounded mb-4"></div>
                    <div className="space-y-4">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="h-20 bg-white/10 rounded"></div>
                      ))}
                    </div>
                  </div>
                }>
                  <ProfileVaults />
                </Suspense>
              </div>
            </div>

            {/* Call to Action for Non-Strategists */}
            <Suspense fallback={null}>
              <div className="text-center mt-16">
                <div className="glass p-8 rounded-xl border border-white/10">
                  <h2 className="text-2xl font-bold mb-4">Become a Strategist</h2>
                  <p className="text-gray-300 mb-6">
                    Create your first vault to mint your Strategist NFT and start building your on-chain reputation
                  </p>
                  <Link
                    href="/create-vault"
                    className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
                  >
                    Create Your First Vault
                  </Link>
                </div>
              </div>
            </Suspense>
          </div>
        </section>
      </div>
    </main>
  )
}
