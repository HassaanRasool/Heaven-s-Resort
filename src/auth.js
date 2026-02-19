import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Mock login for now since verifyPassword logic isn't set up yet
        // In real app, we fetch user from DB and compare hash
        const user = await prisma.user.findUnique({
            where: { email: credentials.email }
        });

        if (!user) {
             // For demo purposes, allow ANY login if user doesn't exist
             // throw new Error("User not found.");
             return { id: "1", name: "Demo User", email: credentials.email, role: "USER" };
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
      }
  },
  pages: {
    signIn: "/login",
  },
});
