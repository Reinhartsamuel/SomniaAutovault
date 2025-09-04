import { Suspense } from 'react'
import Link from 'next/link'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { VaultDetail } from '@/components/vault-detail'
import { VaultActions } from '@/components/vault-actions'
import { VaultPerformance } from '@/components/vault-performance'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function VaultPage({ params }: PageProps) {
  const { id } = await params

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
            {/* Breadcrumb */}
            <div className="mb-8">
              <nav className="flex items-center gap-2 text-sm text-gray-400">
                <Link href="/vaults" className="hover:text-cyan-400 transition-colors">
                  Vaults
                </Link>
                <span className="text-gray-600">/</span>
                <span className="text-cyan-400">Vault #{id}</span>
              </nav>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Vault Details */}
              <div className="lg:col-span-2">
                <Suspense fallback={
                  <div className="glass p-8 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-8 bg-white/10 rounded mb-4"></div>
                    <div className="h-4 bg-white/10 rounded mb-8"></div>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-20 bg-white/10 rounded"></div>
                      ))}
                    </div>
                    <div className="h-32 bg-white/10 rounded"></div>
                  </div>
                }>
                  <VaultDetail vaultId={id} />
                </Suspense>

                {/* Performance Charts */}
                <div className="mt-8">
                  <Suspense fallback={
                    <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                      <div className="h-6 bg-white/10 rounded mb-4"></div>
                      <div className="h-64 bg-white/10 rounded"></div>
                    </div>
                  }>
                    <VaultPerformance vaultId={id} />
                  </Suspense>
                </div>
              </div>

              {/* Right Column - Actions */}
              <div>
                <Suspense fallback={
                  <div className="glass p-6 rounded-xl border border-white/10 animate-pulse">
                    <div className="h-8 bg-white/10 rounded mb-4"></div>
                    <div className="h-12 bg-white/10 rounded mb-4"></div>
                    <div className="h-12 bg-white/10 rounded mb-4"></div>
                    <div className="h-12 bg-white/10 rounded"></div>
                  </div>
                }>
                  <VaultActions vaultId={id} />
                </Suspense>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}