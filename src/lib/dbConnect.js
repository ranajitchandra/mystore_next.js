// src/lib/dbConnect.js
import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGO_DB_URI;
if (!uri) throw new Error("MONGO_DB_URI not found in .env.local");

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
        client = new MongoClient(uri, {
            serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
        });
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
} else {
    client = new MongoClient(uri, {
        serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
    });
    clientPromise = client.connect();
}

export default async function dbConnect(collectionName) {
    const client = await clientPromise;
    return client.db("nextDB").collection(collectionName);
}


















// import { MongoClient, ServerApiVersion } from "mongodb"

// export default function dbConnect(collectionName) {

//     const uri = process.env.MONGO_DB_URI
//     // const uri = "mongodb+srv://testing:123123123@cluster0.spiztbi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
//     console.log(uri);

//     const client = new MongoClient(uri, {
//         serverApi: {
//             version: ServerApiVersion.v1,
//             strict: true,
//             deprecationErrors: true,
//         }
//     });

//     return client.db("userDB").collection(collectionName)
// }
