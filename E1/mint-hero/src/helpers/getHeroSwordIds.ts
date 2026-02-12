import { ENV } from "../env";
import { suiClient } from "../suiClient";

/**
 * Gets the dynamic object fields attached to a hero object by the object's id.
 * For the scope of this exercise, we ignore pagination, and just fetch the first page.
 * Filters the objects and returns the object ids of the swords.
 */
export const getHeroSwordIds = async (id: string): Promise<string[]> => {
  // TODO: Implement this function
  const dynamicFields = await suiClient.getDynamicFields({
    parentId: id,
  });

  const swordIds = dynamicFields.data
    .filter((obj) => obj.objectType === `${ENV.PACKAGE_ID}::blacksmith::Sword`)
    .map((obj) => obj.objectId);
    
  return swordIds;
};
