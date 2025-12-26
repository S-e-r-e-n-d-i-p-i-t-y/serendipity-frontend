import CreateRaffleForm from "../../components/CreateRaffleForm";
import { Button } from "../../components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CreatePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/">
            <Button variant="ghost" className="gap-2 pl-0 hover:bg-transparent hover:text-primary">
                <ArrowLeft className="w-4 h-4" />
                Back to Raffles
            </Button>
        </Link>
      </div>
      
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">Launch a Raffle</h1>
            <p className="text-muted-foreground">Set your terms, invite participants, and let the blockchain pick a winner.</p>
        </div>
        
        <CreateRaffleForm />
      </div>
    </div>
  );
}
