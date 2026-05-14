import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "University Email", type: "email", placeholder: "student@lpu.in" },
        password: { label: "Password (or mock OTP)", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // For MVP demo purposes, if it's a new user, we'll create them on the fly.
        // In production, this would be an OTP verification flow.
        let user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user) {
          const hashedPassword = await bcrypt.hash(credentials.password, 10);
          user = await prisma.user.create({
            data: {
              email: credentials.email,
              name: credentials.email.split("@")[0],
              // mock password check
              bio: hashedPassword // Storing mock password in bio for demo purposes to avoid schema change
            }
          });
          return { id: user.id, email: user.email, name: user.name };
        }

        // Mock password check
        const isPasswordValid = await bcrypt.compare(credentials.password, user.bio || "");

        if (!isPasswordValid) {
          return null;
        }

        return { id: user.id, email: user.email, name: user.name };
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
      }
      return session;
    }
  },
  pages: {
    signIn: "/auth/login",
  }
};
