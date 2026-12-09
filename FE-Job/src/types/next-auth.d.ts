import NextAuth, { DefaultSession } from "next-auth"
import { JWT } from "next-auth/jwt"


interface IUser {
    id: string,
    name: string,
    email: string,
    isVerify: boolean,
    type: string,
    role: string,
    avatar: string,
}

declare module "next-auth" {
    interface Session {
        error: string,
        access_token: string,
        refresh_token: string,
        user: IUser
    }

}

declare module "next-auth/jwt" {
    interface JWT {
        error: string,
        access_token: string,
        refresh_token: string,
        user: IUser
    }
}