import type { APIRoute } from "astro";

export const GET: APIRoute = async (context) => {
  const { params } = context;

  switch (params.provider) {
    case "kakao": {
      const url = new URL("https://kauth.kakao.com/oauth/logout");
      url.searchParams.set("client_id", import.meta.env.KAKAO_AUTH_CLIENT_ID);
      url.searchParams.set(
        "logout_redirect_uri",
        `${context.url.origin}/api/sign-out`
      );

      return new Response(null, {
        status: 302,
        headers: {
          location: url.toString(),
        },
      });
    }
    case "naver":
    case "google": {
      return new Response(null, {
        status: 302,
        headers: {
          location: "/api/sign-out",
        },
      });
    }
    default: {
      return new Response(`OAuth provider not found: ${params.provider}`, {
        status: 404,
      });
    }
  }
};
