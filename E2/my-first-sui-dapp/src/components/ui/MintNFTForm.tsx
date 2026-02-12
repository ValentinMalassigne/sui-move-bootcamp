import { useCurrentAccount, useDAppKit } from "@mysten/dapp-kit-react";
// import { getJsonRpcFullnodeUrl, SuiJsonRpcClient } from "@mysten/sui/jsonRpc";
import { Transaction } from "@mysten/sui/transactions";
import { useQueryClient } from "@tanstack/react-query";

export const MintNFTForm = () => {

    //hooks, variable, context
    // const client = new SuiJsonRpcClient({url: getJsonRpcFullnodeUrl("devenet"), network: "devenet"});

    const account = useCurrentAccount();
    const { signAndExecuteTransaction, getClient } = useDAppKit();
    const suiClient = getClient();
    const queryClient = useQueryClient();

    //functions
    const handleMint = async () => {
        if (!account?.address) {
            alert("Please connect your wallet!");
            return;
        }


        const tx = new Transaction();

        const hero =tx.moveCall({
            target: "0xc413c2e2c1ac0630f532941be972109eae5d6734e540f20109d75a59a1efea1e::hero::mint_hero",
            arguments: [],
        });

        tx.transferObjects(
             [hero],
             account.address
        );
        let res;
        try {
             res = await signAndExecuteTransaction({transaction: tx});
        } catch (e) {
            alert("Transaction failed: " + (e as Error).message);
            return;
        }
        if (res.Transaction?.digest) {
            await suiClient.waitForTransaction({digest: res.Transaction.digest});
        }
        await queryClient.invalidateQueries({
            predicate: (query) => query.queryKey[0] === "ownedObjects" &&
            query.queryKey[1] === account.address,
        })

    }

    //return (ui)
return (
    <button className="p-2 bg-red-400 text-white rounded-md hover:bg-red-500" onClick={handleMint}>Mint Hero</button>
);
}