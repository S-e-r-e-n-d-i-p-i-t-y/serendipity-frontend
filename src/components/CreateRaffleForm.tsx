"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { useConnect } from "@stacks/connect-react"; // Use hook
import { uintCV, stringAsciiCV, PostConditionMode } from "@stacks/transactions";
import { CONTRACT_ADDRESS, CONTRACT_NAME } from "../lib/constants";
import { Loader2 } from "lucide-react";

export default function CreateRaffleForm() {
  const { doContractCall } = useConnect(); // Use doContractCall
  const [title, setTitle] = useState("");
  const [ticketPrice, setTicketPrice] = useState("");
  const [endBlock, setEndBlock] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const price = parseInt(ticketPrice); 
    const block = parseInt(endBlock);

    try {
      await doContractCall({ // Use doContractCall
        contractAddress: CONTRACT_ADDRESS,
        contractName: CONTRACT_NAME,
        functionName: "create-raffle",
        functionArgs: [
          stringAsciiCV(title),
          uintCV(price), 
          uintCV(block)
        ],
        postConditionMode: PostConditionMode.Allow, 
        onFinish: (data: any) => {
          console.log("Transaction ID:", data.txId);
          setIsLoading(false);
          alert("Raffle creation transaction submitted!");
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

  return (
    <Card className="max-w-md mx-auto backdrop-blur-md bg-secondary/30 border-border/50">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Create New Raffle</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Raffle Title</label>
            <Input 
              placeholder="e.g. Weekly Jackpot" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Ticket Price (microSTX)</label>
            <Input 
              type="number" 
              placeholder="e.g. 1000000" 
              value={ticketPrice}
              onChange={(e) => setTicketPrice(e.target.value)}
              required
              min="1"
            />
            <p className="text-xs text-muted-foreground">1 STX = 1,000,000 microSTX</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">End Block Height</label>
            <Input 
              type="number" 
              placeholder="Target block height" 
              value={endBlock}
              onChange={(e) => setEndBlock(e.target.value)}
              required
            />
             <p className="text-xs text-muted-foreground">Current block is aprox. #....</p>
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Create Raffle
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
