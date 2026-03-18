import { NextRequest, NextResponse } from "next/server";
import { getPatients } from "@/lib/mock-data";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const query = request.nextUrl.searchParams.get("q") ?? "";

  await new Promise((resolve) => {
    setTimeout(resolve, 180);
  });

  const patients = getPatients(query);

  return NextResponse.json({
    patients,
    total: patients.length,
  });
}
