import { BalanceChange } from "@mysten/sui/client";
import { normalizeSuiAddress } from "@mysten/sui/utils";

interface Args {
  balanceChanges: BalanceChange[];
  senderAddress: string;
  recipientAddress: string;
}

interface Response {
  recipientSUIBalanceChange: number;
  senderSUIBalanceChange: number;
}

/**
 * Parses the balance changes as they are returned by the SDK.
 * Filters out and formats the ones that correspond to SUI tokens and to the defined sender and recipient addresses.
 */
export const parseBalanceChanges = ({
  balanceChanges,
  senderAddress,
  recipientAddress,
}: Args): Response => {
  // TODO: Implement the function
  const senderBalance = balanceChanges.find((balance) => (balance.owner as any).AddressOwner === senderAddress && balance.coinType === "0x2::sui::SUI");
  const recipientBalance = balanceChanges.find((balance) => (balance.owner as any).AddressOwner === normalizeSuiAddress(recipientAddress) && balance.coinType === "0x2::sui::SUI");

  return {
    recipientSUIBalanceChange: Number(recipientBalance?.amount),
    senderSUIBalanceChange: Number(senderBalance?.amount),
  }
};
