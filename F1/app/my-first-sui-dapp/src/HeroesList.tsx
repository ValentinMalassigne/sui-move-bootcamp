
import { useCurrentClient } from "@mysten/dapp-kit-react";
import {Card, CardContent, CardHeader, CardTitle} from "./components/ui/card";
import { useQuery } from "@tanstack/react-query";

export const HeroesList = () => {
    const client = useCurrentClient();
    const HERO_REGISTRY_TYPE = "0x8074ae8d99a2c1e3fcd0c405fe23ce17633fa2eb93ab4504d2d3360fde854a02::hero::HeroRegistry";

    const {data, isLoading} = useQuery({
        queryKey:["heroesList"],
        queryFn: async() => {
            const objects = await client.getObject({
                objectId: HERO_REGISTRY_TYPE,
                include: {
                    json: true,
                }
            });
            return objects;
            }
        });

        return (
            <Card>
                <CardHeader>
                    <CardTitle>Heroes List</CardTitle>
                </CardHeader>
                <CardContent>
                    {data && !isLoading ? 
                        <div>{(data.object.json?.ids as any).map((id:string) => <div key={id}>{id}</div>)}</div> :
                        <div>Loading...</div>
                    }
                </CardContent>
            </Card>     
    );
        
}