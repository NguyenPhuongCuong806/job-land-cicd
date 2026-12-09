import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { sendRequest } from "@/utils/api";
import { JWT } from "next-auth/jwt"
import { AuthOptions, SessionStrategy } from "next-auth"

export const authOptions: AuthOptions = {

    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            name: "JobLand",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "user" },
                password: { label: "Password", type: "password", placeholder: "password" }
            },
            async authorize(credentials, req) {
                // Add logic here to look up the user from the credentials supplied
                const res = await sendRequest<IBackendRes<JWT>>({
                    url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/login-clients`,
                    method: "POST",
                    body: {
                        username: credentials?.username,
                        password: credentials?.password,
                    }
                })

                if (+res?.statusCode === 200) {
                    return res?.data as any

                }
                else if (+res?.statusCode === 406) {
                    throw new Error("InvalidEmailPasswordError")
                } else {
                    // Return null if user data could not be retrieved
                    throw new Error("email/password không đúng")
                }
            }
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            httpOptions: {
                timeout: 40000,
            },
        })
    ],
    session: {
        strategy: "jwt" as SessionStrategy,
        maxAge: Number(process.env.NEXTAUTH_EXPIRE_SESSION),
    },
    callbacks: {
        async jwt({ token, account, profile, user, trigger }) {
            if (trigger === "signIn" && account?.provider !== "credentials") {
                const res = await sendRequest<IBackendRes<JWT>>({
                    url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/social-media`,
                    method: "POST",
                    body: {
                        type: account?.provider.toLocaleUpperCase(),
                        username: user.email,
                        avatar: user.image,
                        name: user?.name
                    }
                })

                if (+res.statusCode === 200 && res.data) {
                    token = res.data
                }
                else if (+res?.statusCode === 400) {
                    throw new Error("InvalidEmailPasswordError")
                    token.error = "EmailIsExists";
                } else {
                    throw new Error("InvalidEmailPasswordError")
                    // Ném lỗi khác nếu cần
                    token.error = "EmailIsExists";
                }
            }
            if (trigger === "signIn" && account?.provider === "credentials") {
                console.log("check user", user)
                //@ts-ignore
                token = user;
            }
            return token
        },

        async session({ session, token, user }) {
            if (token) {
                session.access_token = token.access_token
                // session.refresh_token = token.refresh_token
                session.user = token.user
                session.error = token.error
            }
            return session
        },
    },
    pages: {
        signIn: "/en/login",
    },

}