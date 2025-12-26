'use client'

import { createAppKit } from '@reown/appkit/react'
import { networks, projectId, metadata, bitcoinAdapter, userSession } from '@/config'
import React, { type ReactNode } from 'react'
import { Connect } from '@stacks/connect-react';

if (!projectId) {
  console.warn('Project ID is not defined')
}

// Create AppKit instance
createAppKit({
  adapters: [bitcoinAdapter as any],
  networks,
  metadata,
  projectId: projectId,
  themeMode: 'dark', 
  features: {
    analytics: true, 
    email: false,
    socials: []
  },
  themeVariables: {
    '--w3m-accent': '#8b5cf6', // Matching Primary Purple
    '--w3m-border-radius-master': '1px' 
  }
})

function ContextProvider({ children }: { children: ReactNode }) {
  const authOptions = {
    appDetails: {
      name: "Serendipity",
      icon: typeof window !== 'undefined' ? window.location.origin + '/icon.png' : '/icon.png',
    },
    userSession,
  };

  return (
    <Connect authOptions={authOptions}>
      {children}
    </Connect>
  )
}

export default ContextProvider
