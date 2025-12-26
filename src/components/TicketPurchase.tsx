"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { useConnect } from "@stacks/connect-react"; // Use hook from library
import { uintCV, PostConditionMode } from "@stacks/transactions";
import { CONTRACT_ADDRESS, CONTRACT_NAME } from "../lib/constants";
import { Loader2, Ticket } from "lucide-react";

interface TicketPurchaseProps {
  raffleId: number;
  ticketPrice: number; // in microSTX
}

export default function TicketPurchase({ raffleId, ticketPrice }: TicketPurchaseProps) {
  const { doContractCall } = useConnect(); // Destructure doContractCall
  const [count, setCount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleBuy = async () => {
    setIsLoading(true);
    const functionName = count === 1 ? "buy-ticket" : "buy-multiple-tickets";
    const functionArgs = count === 1 
        ? [uintCV(raffleId)]
        : [uintCV(raffleId), uintCV(count)];

    try {
      await doContractCall({ // Use doContractCall
        contractAddress: CONTRACT_ADDRESS,
        contractName: CONTRACT_NAME,
        functionName: functionName,
        functionArgs: functionArgs,
        postConditionMode: PostConditionMode.Allow, 
        onFinish: (data: any) => {
          console.log("Transaction ID:", data.txId);
          setIsLoading(false);
          alert("Ticket purchase submitted!");
        },
        onCancel: () => {
          setIsLoading(false);
        },
      });
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const totalCost = count * ticketPrice;
  const totalCostSTX = totalCost / 1000000;

  return (
    <Card className="bg-secondary/30 backdrop-blur-md border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-accent" />
            Buy Tickets
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
            <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setCount(Math.max(1, count - 1))}
            >
                -
            </Button>
            <Input 
                type="number" 
                value={count} 
                onChange={(e) => setCount(parseInt(e.target.value) || 1)}
                className="text-center text-lg w-20"
                min="1"
            />
            <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setCount(count + 1)}
            >
                +
            </Button>
        </div>
        
        <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Total Cost:</span>
            <span className="font-bold text-lg">{totalCostSTX} STX</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90" 
            onClick={handleBuy}
            disabled={isLoading}
        >
             {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Purchase Tickets"}
        </Button>
      </CardFooter>
    </Card>
  );
}
