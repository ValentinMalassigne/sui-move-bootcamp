import { SuiTransactionBlockResponse } from "@mysten/sui/client";
import { coinWithBalance, Transaction } from "@mysten/sui/transactions";
import { suiClient } from "../suiClient";
import { getSigner } from "./getSigner";
import { SUI_TYPE_ARG } from "@mysten/sui/utils";

interface Args {
  amount: number;
  senderSecretKey: string;
  recipientAddress: string;
}

/**
 * Transfers the specified amount of SUI from the sender secret key to the recipient address.
 * Returns the transaction response, as it is returned by the SDK.
 */
export const transferSUI = async ({
  amount,
  senderSecretKey,
  recipientAddress,
}: Args): Promise<SuiTransactionBlockResponse> => {
  // tx is our ptb : transaction block, which we will build by adding commands to it
  const tx = new Transaction();
  
  // TODO: Add the commands to the transaction
  // const coins = tx.splitCoins(SUI_TYPE_ARG, [amount]);  
  // coins[0];

  tx.transferObjects([
    coinWithBalance({
      type: SUI_TYPE_ARG,
      balance: amount,
      useGasCoin: true,
    })
  ], recipientAddress);

  return suiClient.signAndExecuteTransaction({
    transaction: tx,
    signer: getSigner({ secretKey: senderSecretKey }),
    options: {
      showEffects: true,
      showBalanceChanges: true,
    },
  });
};
