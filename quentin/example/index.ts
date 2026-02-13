import {bcs} from "@mysten/bcs";

// Pour serialiser :
const thousand = 1000;
const serializedBytes = bcs.u32().serialize(thousand);
console.log(Buffer.from(serializedBytes.toBytes()).toString("hex"));

// Pour déserialiser :
const bytes = Buffer.from("e803", "hex");  
const res = bcs.u16().parse(bytes)
console.log(res);

