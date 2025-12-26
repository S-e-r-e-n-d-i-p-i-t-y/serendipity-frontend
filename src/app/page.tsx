import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import Link from "next/link";
import { Ticket, Trophy, Timer } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="py-20 text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Serendipity
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          The fairest decentralized raffle platform on Stacks. <br/>
          Create raffles, buy tickets, and win big with on-chain transparency.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/create">
            <Button size="lg" className="rounded-full px-8 text-lg shadow-lg shadow-primary/20">
              Start a Raffle
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="rounded-full px-8 text-lg">
            How it works
          </Button>
        </div>
      </section>

      {/* Active Raffles Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Timer className="w-8 h-8 text-warning" /> 
            Active Raffles
          </h2>
          <Button variant="ghost" className="text-muted-foreground">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Skeleton / Demo Cards - real data integration later */}
          {[1, 2, 3].map((i) => (
             <Card key={i} className="group hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 bg-secondary/30 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="flex justify-between items-start">
                    <span className="text-xl group-hover:text-primary transition-colors">Amazing Prize #{i}</span>
                    <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                        Active
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Prize Pool</span>
                        <span className="font-bold flex items-center gap-1">
                            <Trophy className="w-4 h-4 text-yellow-500" />
                            1,000 STX
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Ticket Price</span>
                        <span className="font-bold flex items-center gap-1">
                            <Ticket className="w-4 h-4 text-accent" />
                            10 STX
                        </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                        <div className="bg-gradient-to-r from-primary to-accent h-full w-[60%]" />
                    </div>
                    <div className="text-xs text-center text-muted-foreground">
                        60 / 100 Tickets Sold
                    </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-gradient-to-r from-primary to-blue-600 hover:opacity-90 transition-opacity">
                    Buy Ticket
                  </Button>
                </CardFooter>
             </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
