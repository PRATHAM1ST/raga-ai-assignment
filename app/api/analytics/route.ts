import { NextRequest, NextResponse } from "next/server";
import { getAnalytics } from "@/lib/mock-data";
import type { AnalyticsRange } from "@/lib/types";

const validRanges: AnalyticsRange[] = ["7d", "30d", "90d"];

function toRange(range: string | null): AnalyticsRange {
  if (!range) {
    return "30d";
  }

  if (validRanges.includes(range as AnalyticsRange)) {
    return range as AnalyticsRange;
  }

  return "30d";
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const range = toRange(request.nextUrl.searchParams.get("range"));

  await new Promise((resolve) => {
    setTimeout(resolve, 200);
  });

  return NextResponse.json(getAnalytics(range));
}
