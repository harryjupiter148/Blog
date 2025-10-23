import type { Config } from "@netlify/functions";

export default async (req: Request) => {
  console.log("The homepage endpoint has been visited!");
  return new Response("Welcome to the homepage!", {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
    },
  });
};

export const config: Config = {
  path: "/api",
};
