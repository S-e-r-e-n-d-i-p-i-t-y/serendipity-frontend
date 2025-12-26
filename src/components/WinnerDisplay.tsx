import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Trophy, User } from "lucide-react";

interface WinnerDisplayProps {
  winner: string;
  myAddress?: string | null;
}

export default function WinnerDisplay({ winner, myAddress }: WinnerDisplayProps) {
  const isMe = myAddress === winner;

  return (
    <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/50">
      <CardHeader>
        <CardTitle className="text-yellow-500 flex items-center gap-2">
            <Trophy className="w-6 h-6" />
            Winner Announced!
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 bg-secondary p-3 rounded-lg">
            <div className="bg-yellow-500/20 p-2 rounded-full">
                <User className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Winning Address</span>
                <span className="font-mono text-sm break-all">{winner}</span>
            </div>
        </div>
        
        {isMe && (
            <div className="p-3 bg-green-500/20 text-green-500 rounded-md text-center font-bold animate-pulse">
                🎉 Congratulations! You won this raffle! 🎉
            </div>
        )}
      </CardContent>
    </Card>
  );
}
