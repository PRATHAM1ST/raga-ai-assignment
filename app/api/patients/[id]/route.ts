import { NextResponse } from "next/server";
import { getPatientById } from "@/lib/mock-data";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_: Request, context: RouteParams): Promise<NextResponse> {
  const { id } = await context.params;

  await new Promise((resolve) => {
    setTimeout(resolve, 140);
  });

  const patient = getPatientById(id);

  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  return NextResponse.json({ patient });
}
