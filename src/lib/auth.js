import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("Course-Hub");

export const auth = betterAuth({
    emailAndPassword: { 
    enabled: true,
   
  }, 
  database: mongodbAdapter(db, {
    client,
  }),
  plugins: [admin({ defaultRole: "student" })],
});