import { SuiObjectResponse } from "@mysten/sui/client";

export interface Hero {
  id: string;
  health: string;
  stamina: string;
}

interface HeroContent {
  fields: {
    id: { id: string };
    health: string;
    stamina: string;
  };
}

/**
 * Parses the content of a hero object in a SuiObjectResponse.
 * Maps it to a Hero object.
 */
export const parseHeroContent = (objectResponse: SuiObjectResponse): Hero => {
  // Implement the function to parse the hero content
  const objAsData = (objectResponse.data as any).content as HeroContent;
  
  const hero = {
    id: objAsData.fields.id.id,
    health: objAsData.fields.health,
    stamina: objAsData.fields.stamina,
  } as Hero;

  return hero;


};
