import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ url, redirect }) => {
  const error = url.searchParams.get("error");
  const error_description = url.searchParams.get("error_description");

  if (error === "access_denied") {
    console.log(error, error_description);
    return redirect("/", 302);
  }

  return new Response(
    JSON.stringify({
      error: error ?? "Unknown Error",
      error_description: error_description ?? "No description provided",
    }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
};
