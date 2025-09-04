import { Suspense } from 'react'
import Link from 'next/link'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { VaultGrid } from '@/components/vault-grid'
import { VaultFilters } from '@/components/vault-filters'
import { VaultStats } from '@/components/vault-stats'

export default function VaultsPage() {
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
                  <Link href="/vaults" className="text-cyan-400 font-semibold">Vaults</Link>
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
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Strategy Vaults
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Discover high-yield strategies from top-performing strategists on the Somnia network
              </p>
            </div>

            {/* Vault Statistics */}
            <Suspense fallback={<div className="animate-pulse h-8 bg-white/10 rounded mb-8"></div>}>
              <VaultStats />
            </Suspense>

            {/* Filters */}
            <div className="mb-8">
              <VaultFilters />
            </div>

            {/* Vault Grid */}
            <Suspense fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-6 bg-white/10 rounded mb-4"></div>
                    <div className="h-4 bg-white/10 rounded mb-2"></div>
                    <div className="h-4 bg-white/10 rounded mb-4"></div>
                    <div className="h-10 bg-white/10 rounded"></div>
                  </div>
                ))}
              </div>
            }>
              <VaultGrid />
            </Suspense>
          </div>
        </section>
      </div>
    </main>
  )
}