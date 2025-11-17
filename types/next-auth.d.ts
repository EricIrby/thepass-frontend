import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      accessToken: string;
      refreshToken: string;
      companies: string[];
      roles: string[];
    } & DefaultSession["user"];
  }

  interface User {
    accessToken: string;
    refreshToken: string;
    companies: string[];
    roles: string[];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken: string;
    refreshToken: string;
    companies: string[];
    roles: string[];
  }
}
