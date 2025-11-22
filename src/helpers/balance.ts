import type { WalletBalance } from "../types/balance";
import { getPriority } from "./priority";

/* We've separate the filter balances */
export const filterBalances = (balances:WalletBalance[]) => {
    return balances.filter((balance: WalletBalance) => 
        {
            const balancePriority = getPriority(balance.blockchain);

            /*
                1.Nested condition is not bad but we can optimized to make it more readable by avoiding nested condition at best
                2. Wrong variable lhsPriority, it should be balancePrioriy
            */
            if (balancePriority <= -99) return false;
            if (balance.amount <= 0) return true;
            return false

        })
}