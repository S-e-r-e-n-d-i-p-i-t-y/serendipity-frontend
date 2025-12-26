import Link from "next/link";
import WalletConnect from "./WalletConnect";
import { Ticket } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Ticket className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Serendipity
          </span>
        </Link>

        <div className="flex items-center gap-4">
            <Link href="/create" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">
                Create Raffle
            </Link>
            <WalletConnect />
        </div>
      </div>
    </nav>
  );
}
