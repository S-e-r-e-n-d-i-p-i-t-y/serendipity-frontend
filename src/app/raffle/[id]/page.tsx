"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getRaffleInfo } from "../../../lib/stacks";
import TicketPurchase from "../../../components/TicketPurchase";
import WinnerDisplay from "../../../components/WinnerDisplay";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../components/ui/card";
import { ArrowLeft, Timer, Coins, Ticket } from "lucide-react";
import Link from "next/link";
import { userSession } from "../../../components/WalletConnect";

export default function RafflePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const raffleId = parseInt(id as string);

  const [raffle, setRaffle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [myAddress, setMyAddress] = useState<string | null>(null);

  useEffect(() => {
    if (userSession.isUserSignedIn()) {
      setMyAddress(userSession.loadUserData().profile.stxAddress.testnet);
    }
    
    // Fetch raffle data
    // For MVP/Demo if id is strictly 1, 2, 3 we might mock if contract returns null
    // But let's try real fetch
    const fetchRaffle = async () => {
        const data = await getRaffleInfo(raffleId);
        if (data) {
             // Transform Clarity data to usable JS object
             // Clarity returns values like { type: 1, value: ... }
             // This needs a helper usually, but assuming cvToJSON returns clean internal values or we parse
             // Ideally we use a better parser, but for now let's mock if null to show UI
             setRaffle(data);
        } else {
             // Mock data for display purposes if contract empty
             setRaffle({
                title: `Raffle #${raffleId}`,
                "ticket-price": 10000000,
                "prize-pool": 500000000,
                "end-block": 150000,
                status: "active",
                description: "This is a demo raffle."
             });
        }
        setLoading(false);
    };

    if (!isNaN(raffleId)) {
        fetchRaffle();
    }
  }, [raffleId]);

  if (loading) return <div className="p-20 text-center">Loading raffle details...</div>;
  if (!raffle) return <div className="p-20 text-center">Raffle not found</div>;

  const isActive = raffle.status === "active";
  const prizePoolSTX = (parseInt(raffle["prize-pool"]) || 0) / 1000000;
  const ticketPrice = parseInt(raffle["ticket-price"]) || 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/">
            <Button variant="ghost" className="gap-2 pl-0 hover:bg-transparent hover:text-primary">
                <ArrowLeft className="w-4 h-4" />
                Back to Raffles
            </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-white">
                {raffle.title?.value || raffle.title}
            </h1>
            
            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-secondary/20">
                    <CardHeader className="pb-2">
                        <CardDescription>Prize Pool</CardDescription>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            <Coins className="w-5 h-5 text-yellow-500" />
                            {prizePoolSTX} STX
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card className="bg-secondary/20">
                     <CardHeader className="pb-2">
                        <CardDescription>Status</CardDescription>
                        <CardTitle className="text-2xl capitalize flex items-center gap-2">
                            <Timer className="w-5 h-5 text-accent" />
                            {raffle.status?.value || raffle.status}
                        </CardTitle>
                    </CardHeader>
                </Card>
            </div>

            <div className="prose dark:prose-invert">
                <p className="text-muted-foreground">
                    Buy a ticket to participate in this raffle. The winner will be selected randomly using the block hash.
                </p>
                <ul className="text-sm space-y-2 mt-4 text-muted-foreground list-disc pl-4">
                    <li>Ticket Price: {ticketPrice / 1000000} STX</li>
                    <li>End Block: {raffle["end-block"]?.value || raffle["end-block"]}</li>
                </ul>
            </div>
        </div>

        <div className="space-y-6">
            {isActive ? (
                <TicketPurchase raffleId={raffleId} ticketPrice={ticketPrice} />
            ) : (
                <WinnerDisplay 
                    winner={raffle.winner?.value || raffle.winner} 
                    myAddress={myAddress}
                />
            )}
        </div>
      </div>
    </div>
  );
}
