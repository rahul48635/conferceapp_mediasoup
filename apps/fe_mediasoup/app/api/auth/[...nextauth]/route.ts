import { prisma } from "@repo/db/lib/prismaClient";
import NextAuth, { User, Account, Profile } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: {
          label: "Username",
          placeholder: "Enter username",
          type: "text",
        },
        password: {
          label: "Password",
          placeholder: "Enter Password",
          type: "text",
        },
      },
      authorize: async (credentials) => {
        await prisma.user.findUnique({
          where: {
            email: credentials?.username,
            password: credentials?.password,
          },
        });
        return null;
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID ?? "",
      clientSecret: process.env.GOOGLE_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn(params: {
      user: User;
      account: Account | null;
      profile?: Profile;
      email?: { verificationRequest?: boolean };
      credetials?: Record<string, unknown>;
    }) {
      const { user } = params;
      await prisma.user.create({
        data: {
          email: user.email,
        },
      });
      return true;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(AuthOptions);

export { handler as GET, handler as POST };
