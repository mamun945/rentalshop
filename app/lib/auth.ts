
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(
  process.env.BETTER_AUTH_MONGODB_URI as string
);

const db = client.db("shopRant");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  // Email & Password Authentication
  emailAndPassword: {
    enabled: true,
  },

  // Google Authentication
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  // User Additional Fields
  user: {
    additionalFields: {
      role: {
        type: ["customer", "owner"],
        required: true,
        defaultValue: "customer",
        input: true,
      },
      name: {
        type: "string",
        required: false,
      },
      image: {
        type: "string",
        required: false,
      },
    },
  },
});
