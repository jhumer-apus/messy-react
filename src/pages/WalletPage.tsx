import { useMemo, type PropsWithChildren } from "react";
import { getPriority } from "../helpers/priority";
import { filterBalances } from "../helpers/balance";
import type { WalletBalance } from "../types/balance";

/* Extends of creating new interface same as on WalletBalance just use extends and add another properties.*/
interface FormattedWalletBalance extends WalletBalance{
  formatted: string;
}

/* Remove BoxProps as extension since we're not adding new props */
interface Props {

}

/* Change "Props" to "PropsWithChildren" if we're expecting to include a children */
const WalletPage: React.FC<Props> = (props: PropsWithChildren<Props>) => {
    const { children, ...rest } = props;
    const balances = useWalletBalances();
    const prices = usePrices();


    const sortedBalances = useMemo(() => {
        const filteredBalances = filterBalances(balances)
        return filteredBalances.sort((lhs: WalletBalance, rhs: WalletBalance) => {
                const leftPriority = getPriority(lhs.blockchain);
                const rightPriority = getPriority(rhs.blockchain);

                /* Interchanging variable for this condition is bad we instead change the operator for more readability and prevent confusion rather than intechanging the variable */
                if (leftPriority > rightPriority) {
                    return -1;
                } else if (leftPriority < rightPriority) {
                    return 1;
                } else {
                    /* Return same position when nothing matches the condition */
                    return 0
                }
        });
    }, [balances, prices]);

    /* use useMemo to avoid unnecessary re-rendering */
    const formattedBalances = useMemo(() => 
        sortedBalances.map((balance: WalletBalance) => {
            return {
                ...balance,
                formatted: balance.amount.toFixed()
            }
    }), [sortedBalances])


    /* 
        1. use useMemo to avoid unneccessary re-rendering of DOM 
        2. Since we've formatted the balances replace the sortedBalances with formattedBalances
    */
    const rows = useMemo(() => {
        return formattedBalances.map((balance: FormattedWalletBalance, index: number) => {
            const usdValue = prices[balance.currency] * balance.amount;
            return (
                    <WalletRow 
                        className={classes.row}
                        key={index}
                        amount={balance.amount}
                        usdValue={usdValue}
                        formattedAmount={balance.formatted}
                    />
                )
            })
    },
    [sortedBalances])

  return (
    <div {...rest}>
      {rows}
    </div>
  )
}

export default WalletPage;