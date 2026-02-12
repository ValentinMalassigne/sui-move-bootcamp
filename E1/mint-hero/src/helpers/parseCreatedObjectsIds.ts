import { SuiObjectChange } from "@mysten/sui/client";
import { ENV } from "../env";

interface Args {
  objectChanges: SuiObjectChange[];
}

interface Response {
  swordsIds: string[];
  heroesIds: string[];
}

/**
 * Parses the provided SuiObjectChange[].
 * Extracts the IDs of the created Heroes and Swords NFTs, filtering by objectType.
 */
export const parseCreatedObjectsIds = ({ objectChanges }: Args): Response => {
  const createdSwords = objectChanges.filter((obj) => obj.type === "created" && obj.objectType === `${ENV.PACKAGE_ID}::blacksmith::Sword`);
  const createdHeroes = objectChanges.filter((obj) => obj.type === "created" && obj.objectType === `${ENV.PACKAGE_ID}::hero::Hero`);
  return {
    swordsIds: createdSwords.map((sword) => (sword as any).objectId),
    heroesIds: createdHeroes.map((hero) => (hero as any).objectId),
  };
};
