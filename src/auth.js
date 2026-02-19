import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";

export const authOptions = {
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Mock login for now since verifyPassword logic isn't set up yet
        // In real app, we fetch user from DB and compare hash
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user) {
          // For demo purposes, allow ANY login if user doesn't exist
          // throw new Error("User not found.");
          return {
            id: "1",
            name: "Demo User",
            email: credentials.email,
            role: "USER",
          };
        }

        return user;
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token?.sub && session.user) {
        session.user.id = token.sub;
        session.user.role = token.role;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
};

export default NextAuth(authOptions);
