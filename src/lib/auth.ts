import { betterAuth } from "better-auth";
import { genericOAuth } from "better-auth/plugins";
import { Pool } from "pg";

export const auth = betterAuth({
  onAPIError: {
    errorURL: "/api/error",
  },
  database: new Pool({
    connectionString: import.meta.env.DB_CONNECTION_STRING,
  }),
  user: {
    additionalFields: {
      provider: {
        type: "string",
        required: true,
      },
      provider_user_id: {
        type: "string",
        required: true,
      },
    },
    deleteUser: {
      enabled: true,
    },
  },
  plugins: [
    genericOAuth({
      config: [
        {
          providerId: "kakao",
          clientId: import.meta.env.KAKAO_AUTH_CLIENT_ID,
          discoveryUrl: import.meta.env.KAKAO_AUTH_DISCOVERY_URL,
          scopes: ["openid"],
          // https://github.com/better-auth/better-auth/blob/9db29660f742d70246f8b800a8ed4a828178dca6/packages/better-auth/src/plugins/generic-oauth/index.ts#L310
          // without email and name, user cannot be created
          mapProfileToUser: (profile) => ({
            name: profile.nickname,
            email: profile.id,
            emailVerified: true,
            provider: "kakao",
            provider_user_id: profile.id,
          }),
        },
        {
          providerId: "naver",
          clientId: import.meta.env.NAVER_AUTH_CLIENT_ID,
          clientSecret: import.meta.env.NAVER_AUTH_CLIENT_SECRET,
          discoveryUrl: import.meta.env.NAVER_AUTH_DISCOVERY_URL,
          scopes: ["openid"],
          mapProfileToUser: (profile) => {
            return {
              id: profile.response.id,
              name: profile.response.nickname,
              image: profile.response.profile_image,
              email: profile.response.id,
              emailVerified: true,
              provider: "naver",
              provider_user_id: profile.response.id,
            };
          },
        },
        {
          providerId: "google",
          clientId: import.meta.env.GOOGLE_AUTH_CLIENT_ID,
          clientSecret: import.meta.env.GOOGLE_AUTH_CLIENT_SECRET,
          discoveryUrl: import.meta.env.GOOGLE_AUTH_DISCOVERY_URL,
          // https://developers.google.com/identity/protocols/oauth2/scopes#google-sign-in
          scopes: ["openid", "email", "profile"],
          // @ts-ignore
          mapProfileToUser: (profile) => {
            return {
              provider: "google",
              provider_user_id: profile.id,
            };
          },
        },
      ],
    }),
  ],
});

// https://www.better-auth.com/docs/concepts/typescript#additional-fields
export type Session = typeof auth.$Infer.Session;
