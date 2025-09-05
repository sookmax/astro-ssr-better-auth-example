import { createAuthClient } from "better-auth/client";
import {
  genericOAuthClient,
  inferAdditionalFields,
} from "better-auth/client/plugins";
import type { auth } from "./auth";

export const authClient = createAuthClient({
  // https://www.better-auth.com/docs/concepts/typescript#inferring-additional-fields-on-client
  plugins: [inferAdditionalFields<typeof auth>(), genericOAuthClient()],
});
