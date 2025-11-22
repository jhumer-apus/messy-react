/* 
    1. Change type "any" to "string" since we're expecting a string for switch cases 
    2. Separate the get priority function 
    3. Change switch cases to object type for more readability.
*/
export const getPriority = (blockchain: string): number => {
    const priority: Record<string, number> = {
        Osmosis: 100,
        Ethereum: 50,
        Arbitrum: 30,
        Zilliqa: 20,
        Neo: 20,
    }

    return priority[blockchain] ?? -99

}