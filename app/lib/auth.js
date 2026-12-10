import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("pizzahub");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: client,
  }),
  
  secret: process.env.BETTER_AUTH_SECRET,


   emailAndPassword: { 
    enabled: true, 
  },
   socialProviders: {
        github: { 
            clientId: process.env.GITHUB_CLIENT_ID , 
            clientSecret: process.env.GITHUB_CLIENT_SECRET  ,
            mapProfileToUser: () => ({ role: "Customer" }),
        }, 
    },
     session: {
    cookieCache: {
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer", // ডিফল্টভাবে সবাই customer হবে
      },
    },
  },
});

