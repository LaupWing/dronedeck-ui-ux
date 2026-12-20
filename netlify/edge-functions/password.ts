import type { Config, Context } from "https://edge.netlify.com";

// The login lives in the Netlify environment variables, not in this public repo.
// Without them nobody gets in.
export default async (request: Request, context: Context) => {
  const user = Netlify.env.get("SITE_USER");
  const password = Netlify.env.get("SITE_PASSWORD");

  if (user && password && request.headers.get("authorization") === "Basic " + btoa(`${user}:${password}`)) {
    return context.next();
  }

  return new Response("Password required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="DroneDeck proposal"' },
  });
};

export const config: Config = { path: "/*" };
