'use client'

import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { arbitrumSepolia, mainnet, sepolia } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit'
import '@rainbow-me/rainbowkit/styles.css'




// Somnia chain configuration
const somnia = {
  id: parseInt(process.env.NEXT_PUBLIC_SOMNIA_CHAIN_ID || '50312'),
  name: 'Somnia',
  network: 'somnia',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia',
    symbol: 'SOM',
  },
  rpcUrls: {
    default: {
      http: [process.env.NEXT_PUBLIC_SOMNIA_RPC_URL!],
    },
    public: {
      http: [process.env.NEXT_PUBLIC_SOMNIA_RPC_URL!],
    },
  },
  blockExplorers: {
    default: {
      name: 'Somnia Explorer',
      url: process.env.NEXT_PUBLIC_SOMNIA_EXPLORER_URL!,
    },
  },
  testnet: process.env.NEXT_PUBLIC_ENABLE_TESTNET === 'true',
}

const config = createConfig({
  chains: [somnia, mainnet, sepolia, arbitrumSepolia],
  connectors: [
    injected(),
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id',
    }),
  ],
  transports: {
    [arbitrumSepolia.id]: http(),
    [somnia.id]: http(),
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
  ssr: true,
})

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  }))

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
