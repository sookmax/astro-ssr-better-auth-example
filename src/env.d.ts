/// <reference path="../.astro/types.d.ts" />

declare namespace App {
  // Note: 'import {} from ""' syntax does not work in .d.ts files.
  interface Locals {
    user: import("@/lib/auth").Session["user"] | null;
    session: import("@/lib/auth").Session["session"] | null;
  }
}

interface ImportMetaEnv {
  readonly DB_CONNECTION_STRING: string;

  readonly KAKAO_AUTH_CLIENT_ID: string;
  readonly KAKAO_AUTH_DISCOVERY_URL: string;

  readonly NAVER_AUTH_CLIENT_ID: string;
  readonly NAVER_AUTH_CLIENT_SECRET: string;
  readonly NAVER_AUTH_DISCOVERY_URL: string;

  readonly GOOGLE_AUTH_CLIENT_ID: string;
  readonly GOOGLE_AUTH_CLIENT_SECRET: string;
  readonly GOOGLE_AUTH_DISCOVERY_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
