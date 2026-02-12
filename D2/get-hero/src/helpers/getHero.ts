import { SuiObjectResponse } from "@mysten/sui/client";
import { suiClient } from "../suiClient";

/**
 * Uses SuiClient to get a hero object by its ID.
 * Uses the required SDK options to include the content and the type of the object in the response.
 */
export const getHero = async (id: string): Promise<SuiObjectResponse> => {
  //Implement the function to get the hero object by its ID
  const obj = await suiClient.getObject({
    id,
    options: {
      showType: true,
      showContent: true,
    },
  });

  // await suiClient.getOwnedObjects({
  //   owner:"MY_OWNER",
  //   options: {
  //     showContent: true,
  //   },
  // })

  console.log(obj);
  console.log("content fields", (obj.data as any).content?.fields); 
  return obj;
};
