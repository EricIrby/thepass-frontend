import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

const FRAPPE_API_BASE = process.env.NEXT_PUBLIC_FRAPPE_API_URL || 'http://localhost:8000';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Frappe Credentials",
      credentials: {
        username: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          // Call Frappe login API
          const response = await fetch(`${FRAPPE_API_BASE}/api/method/blkshp_os.api.auth.login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: credentials.username,
              password: credentials.password,
            }),
          });

          if (!response.ok) {
            return null;
          }

          const data = await response.json();
          const { access_token, refresh_token, user } = data.message;

          // Return user object with tokens
          return {
            id: user.email,
            email: user.email,
            name: user.full_name,
            image: user.user_image,
            accessToken: access_token,
            refreshToken: refresh_token,
            companies: user.companies,
            roles: user.roles,
          };
        } catch (error) {
          console.error('Authentication error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // Initial sign in
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.companies = user.companies;
        token.roles = user.roles;
      }
      return token;
    },
    async session({ session, token }) {
      // Send properties to the client
      session.user.accessToken = token.accessToken as string;
      session.user.refreshToken = token.refreshToken as string;
      session.user.companies = token.companies as string[];
      session.user.roles = token.roles as string[];
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
});
