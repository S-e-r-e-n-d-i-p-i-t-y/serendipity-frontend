
import { bitcoin, bitcoinTestnet } from '@reown/appkit/networks'
import type { AppKitNetwork } from '@reown/appkit/networks'
import { BitcoinAdapter } from '@reown/appkit-adapter-bitcoin'
import { AppConfig, UserSession } from '@stacks/connect';

// Get projectId from environment variables or use placeholder
export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || "b56e18d47c72ab683b10814fe9495694" // Using a public demo ID or placeholder

if (!projectId) {
  console.warn('Project ID is not defined')
}

// Metadata is optional
export const metadata = {
  name: 'Serendipity',
  description: 'Fair On-Chain Raffles',
  url: 'https://serendipity.app', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

export const networks = [bitcoin, bitcoinTestnet] as [AppKitNetwork, ...AppKitNetwork[]]

// Set up Bitcoin Adapter
export const bitcoinAdapter = new BitcoinAdapter({
  projectId: projectId
})

// Stacks Configuration
const appConfig = new AppConfig(['store_write', 'publish_data']);

// Only instantiate UserSession on the client
export const userSession = typeof window !== 'undefined' 
  ? new UserSession({ appConfig }) 
  : undefined as unknown as UserSession;
