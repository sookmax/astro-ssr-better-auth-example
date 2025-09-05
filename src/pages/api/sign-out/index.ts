import { auth } from "@/lib/auth";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ request }) => {
  try {
    await auth.api.signOut({ headers: request.headers });
  } catch (error) {
    console.error(error);
  } finally {
    return new Response(null, {
      status: 302,
      headers: {
        Location: "/",
      },
    });
  }
};
