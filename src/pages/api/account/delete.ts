import { auth } from "@/lib/auth";
import type { APIRoute } from "astro";

export const DELETE: APIRoute = async ({ request }) => {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return new Response("User info not found", { status: 400 });
  }

  // need to retreive the tokens before deleting the user from db
  const oAuthTokens = await auth.api.getAccessToken({
    body: {
      providerId: session.user.provider,
      userId: session.user.id,
    },
  });

  try {
    const result = await auth.api.deleteUser({
      headers: request.headers,
      body: {},
    });
    console.log(result);
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify(error), { status: 500 });
  }

  try {
    switch (session.user.provider) {
      case "kakao": {
        const result = await fetch("https://kapi.kakao.com/v1/user/unlink", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${oAuthTokens.accessToken}`,
          },
        });

        // https://github.com/sveltejs/kit/issues/12197#issuecomment-2119864047
        // copy the response headers over
        const headers = new Headers(result.headers);
        // delete content-encoding.
        headers.delete("content-encoding");
        return new Response(result.body, {
          headers,
          status: result.status,
          statusText: result.statusText,
        });
      }
      case "naver": {
        const url = new URL("https://nid.naver.com/oauth2.0/token");
        url.searchParams.set("client_id", import.meta.env.NAVER_AUTH_CLIENT_ID);
        url.searchParams.set(
          "client_secret",
          import.meta.env.NAVER_AUTH_CLIENT_SECRET
        );
        url.searchParams.set("access_token", oAuthTokens.accessToken);
        url.searchParams.set("grant_type", "delete");
        const result = await fetch(url);

        // https://github.com/sveltejs/kit/issues/12197#issuecomment-2119864047
        // copy the response headers over
        const headers = new Headers(result.headers);
        // delete content-encoding.
        headers.delete("content-encoding");
        return new Response(result.body, {
          headers,
          status: result.status,
          statusText: result.statusText,
        });
      }
      case "google": {
        const url = new URL("https://oauth2.googleapis.com/revoke");
        url.searchParams.set("token", oAuthTokens.accessToken);
        const result = await fetch(url, {
          method: "POST",
          headers: {
            "Content-type": "application/x-www-form-urlencoded",
          },
        });

        // https://github.com/sveltejs/kit/issues/12197#issuecomment-2119864047
        // copy the response headers over
        const headers = new Headers(result.headers);
        // delete content-encoding.
        headers.delete("content-encoding");
        return new Response(result.body, {
          headers,
          status: result.status,
          statusText: result.statusText,
        });
      }
      default: {
        return new Response(
          `OAuth provider not found: ${session.user.provider}`,
          { status: 400 }
        );
      }
    }
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify(error), { status: 500 });
  }
};
