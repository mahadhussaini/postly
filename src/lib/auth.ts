import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";

const providers = [] as any[];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

if (
  process.env.EMAIL_SERVER_HOST &&
  process.env.EMAIL_SERVER_USER &&
  process.env.EMAIL_SERVER_PASSWORD &&
  process.env.EMAIL_FROM
) {
  providers.push(
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST as string,
        port: Number(process.env.EMAIL_SERVER_PORT ?? 587),
        auth: {
          user: process.env.EMAIL_SERVER_USER as string,
          pass: process.env.EMAIL_SERVER_PASSWORD as string,
        },
      },
      from: process.env.EMAIL_FROM as string,
    })
  );
}

// Development-only credentials provider to ease local testing
if (process.env.NODE_ENV !== "production" && providers.length === 0) {
  providers.push(
    Credentials({
      name: "Dev Login",
      credentials: {
        email: { label: "Email", type: "email", value: "dev@postly.local" },
      },
      async authorize(credentials) {
        const email = (credentials?.email as string) || "dev@postly.local";
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
          user = await prisma.user.create({ data: { email, name: "Developer" } });
        }
        return { id: user.id, email: user.email ?? email, name: user.name ?? "Developer" } as any;
      },
    })
  );
}

const resolvedSecret =
  process.env.AUTH_SECRET ??
  process.env.NEXTAUTH_SECRET ??
  (process.env.NODE_ENV !== "production" ? "dev-secret" : undefined);

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  // Use JWT sessions so middleware does not require DB access
  session: { strategy: "jwt" },
  secret: resolvedSecret,
  pages: {
    signIn: "/signin",
  },
  providers,
  callbacks: {
    async session({ session, token, user }) {
      if (session.user) {
        const id = (token as any)?.sub ?? user?.id;
        if (id) (session.user as any).id = id;
      }
      return session;
    },
  },
});

