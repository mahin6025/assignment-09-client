import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGO_URI environment variable");
}

const client = new MongoClient(uri, {
  maxPoolSize: 10,
});

const clientPromise = client.connect();

const db = (await clientPromise).db("pizzahub");

// const client = new MongoClient(process.env.MONGODB_URI);
// const db = client.db("pizzahub");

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
  plugins: [
    jwt(), // <-- নতুন
  ],
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer", // ডিফল্টভাবে সবাই customer হবে
      },
      premium: {
       type: "boolean",
       required: false,
       defaultValue: false,
       input: false, // security: যাতে কেউ API কল করে নিজেকে premium বানাতে না পারে
     },

    },
  },
});

