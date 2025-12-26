"use client";

import React, { useEffect, useState } from "react";
import { useConnect } from "@stacks/connect-react";
import { Button } from "./ui/button";
import { userSession } from "../config";
import { APP_NAME, APP_ICON } from "../lib/constants";

// Re-export userSession for use in other components
export { userSession };

const WalletConnect = () => {
  const { authenticate } = useConnect();
  const [mounted, setMounted] = useState(false);
  const [userAddress, setUserAddress] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    if (userSession.isUserSignedIn()) {
        const userData = userSession.loadUserData();
        setUserAddress(userData.profile.stxAddress.testnet);
    } 
  }, []);

  const handleConnect = () => {
    authenticate({
      appDetails: {
        name: APP_NAME,
        icon: window.location.origin + APP_ICON,
      },
      redirectTo: "/",
      onFinish: () => {
        const userData = userSession.loadUserData();
        setUserAddress(userData.profile.stxAddress.testnet);
      },
      userSession,
    });
  };

  const disconnect = () => {
    userSession.signUserOut("/");
    setUserAddress(null);
  };

  if (!mounted) return <Button variant="ghost" disabled>Loading...</Button>;

  if (userAddress) {
    return (
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium hidden sm:inline-block font-mono bg-secondary/50 px-2 py-1 rounded">
            {userAddress.slice(0, 5)}...{userAddress.slice(-5)}
        </span>
        <Button variant="outline" onClick={disconnect} className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50">
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <Button onClick={handleConnect} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
      Connect Wallet
    </Button>
  );
};

export default WalletConnect;
