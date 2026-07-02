import { NextResponse } from "next/server";

import { getFollowerCounts } from "@/src/lib/social-stats";

export const revalidate = 21_600;

export async function GET() {
  return NextResponse.json(await getFollowerCounts(), {
    headers: {
      "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400",
    },
  });
}
