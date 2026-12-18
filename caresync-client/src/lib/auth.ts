import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { admin } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db("caresync");

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    emailAndPassword: {    
        enabled: true
    }, 
    user:{
        additionalFields:{
            userType: {
                type: ["patient", "operator", "admin"],
                input: true,
                defaultValue: "patient"
            },
            isBlocked:{
                type: "boolean",
                input: false,
                defaultValue: false
            },
            contactNumber:{
                type: "string",
                input: true,
            },
            status: {
                type: ["pending", "active", "rejected"],
                input: false,
                defaultValue: "pending"
            }
        },  
    },
    plugins: [
        jwt(),
        admin(),
    ],
    database: mongodbAdapter(db, { 
        client 
    }),
});