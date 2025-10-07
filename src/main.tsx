import React from 'react'
import ReactDOM from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { sepolia } from 'wagmi/chains'
import { createAppKit } from '@reown/appkit/react'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import App from './App.tsx'
import './index.css'

const projectId = import.meta.env.VITE_PROJECT_ID || 'b01607be0f5ffa1095386cf0bd2ee209'

// 创建 Wagmi 适配器，用于管理区块链连接和交易
const wagmiAdapter = new WagmiAdapter({
  ssr: false,                    
  networks: [sepolia],           
  projectId,                     
})

// 初始化 AppKit 钱包连接界面
createAppKit({
  adapters: [wagmiAdapter],      
  networks: [sepolia],           
  projectId,                     
  metadata: {                   
    name: 'NFT Market',          
    description: 'Decentralized NFT Marketplace', 
    url: window.location.origin,
    icons: [`${window.location.origin}/vite.svg`]  
  },
  features: {                   
    analytics: false,            
    email: true,                 
    socials: ['google', 'github', 'apple', 'facebook', 'x'], 
    emailShowWallets: true,      
  },
  themeMode: 'dark',            
  themeVariables: {            
    '--w3m-color-mix': '#000000',       
    '--w3m-color-mix-strength': 0,     
  }
})

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)
