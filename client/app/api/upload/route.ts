import { NextRequest, NextResponse } from "next/server";

const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const upstreamForm = new FormData();
  upstreamForm.append("file", file);

  const res = await fetch(`${FASTAPI_URL}/api/parse-resume`, {
    method: "POST",
    body: upstreamForm,
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
