import { fetchCallReadOnlyFunction, cvToJSON, uintCV } from "@stacks/transactions";
import { CONTRACT_ADDRESS, CONTRACT_NAME, NETWORK } from "./constants";

const contractOwner = CONTRACT_ADDRESS;

export async function getTotalRaffles(): Promise<number> {
  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress: contractOwner,
      contractName: CONTRACT_NAME,
      functionName: "get-total-raffles",
      functionArgs: [],
      network: NETWORK,
      senderAddress: contractOwner,
    });
    return parseInt(cvToJSON(result).value.value);
  } catch (e) {
    console.error("Error fetching total raffles", e);
    return 0;
  }
}

export async function getRaffleInfo(raffleId: number) {
  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress: contractOwner,
      contractName: CONTRACT_NAME,
      functionName: "get-raffle-info",
      functionArgs: [uintCV(raffleId)],
      network: NETWORK,
      senderAddress: contractOwner,
    });
    
    // The result is an Optional wrapped tuple.
    // If found, it will be (ok (some { ... })) or something similar depending on Clarity return
    const json = cvToJSON(result);

    if (json.value === null) return null; // ERR_RAFFLE_NOT_FOUND usually returns connection error or wrapping

    // Assuming we get a map here.
    return json.value; 
  } catch (e) {
     console.error(`Error fetching raffle ${raffleId}`, e);
     return null;
  }
}
