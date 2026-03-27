import { useCurrentAccount, useCurrentClient, useDAppKit } from "@mysten/dapp-kit-react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Transaction } from "@mysten/sui/transactions";
import { useQueryClient } from "@tanstack/react-query";

export const CreateHeroForm = () => {
    const account = useCurrentAccount();
    const client = useCurrentClient();
    const queryClient = useQueryClient();
    const { signAndExecuteTransaction } = useDAppKit();
    const MODULE = "0x8074ae8d99a2c1e3fcd0c405fe23ce17633fa2eb93ab4504d2d3360fde854a02::hero";

    const mintHeroWithWeapon = async () => {
        if (!account?.address) {
            alert("Please connect your wallet first!");
            return;
        }

        const tx = new Transaction();

        const hero = tx.moveCall({
            target: `${MODULE}::new_hero`,
            arguments: [tx.pure.string("SpongeBob"), tx.pure.u64(10), tx.object("0xf314506cf4fc348bd8a2245348c830e1225b638b0ae8228bf67c10a6b8f570d7")],
        });

       const weapon = tx.moveCall({
            target: `${MODULE}::new_weapon`,
            arguments: [hero, tx.pure.string("Sword of Valor"), tx.pure.u64(100)],
        });

        tx.moveCall({
            target: `${MODULE}::equip_weapon`,
            arguments: [hero, weapon],
        });

        tx.transferObjects([hero], account.address);

        const resp = await signAndExecuteTransaction({
            transaction: tx,
        });

        await client.waitForTransaction({
            digest: resp.Transaction!.digest,
        })

        await queryClient.invalidateQueries({
            predicate: (query) => query.queryKey[0] === "heroesList",
        })
    }

  return (
    <Card>
        <CardHeader>
            <CardTitle>Create Hero</CardTitle>
        </CardHeader>
        <CardContent>
            <button
                onClick={mintHeroWithWeapon}
                className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
                Mint Hero with Weapon
            </button>
        </CardContent>
     </Card>
  );
}
            