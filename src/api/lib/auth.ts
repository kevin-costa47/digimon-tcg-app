import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// If your Prisma file is located elsewhere, you can change the path
import { PrismaClient } from "../../../generated/prisma/client";

const prisma = new PrismaClient();
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "mongodb",
  }),
  user: {
    changeEmail: {
      enabled: true, // This is the missing piece
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Set to false for easier testing
  },
  trustedOrigins: ["http://localhost:5173"],
  advanced: {
    disableOriginCheck: process.env.NODE_ENV !== "production",
  },
});

export default auth;
