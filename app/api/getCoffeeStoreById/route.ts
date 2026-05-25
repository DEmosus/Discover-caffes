import { findRecordByFilter } from "@/lib/airtable";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id)
    return NextResponse.json({ message: "Id is missing" }, { status: 400 });

  try {
    const records = await findRecordByFilter(id);
    if (records.length === 0)
      return NextResponse.json(
        { message: `No store found for id: ${id}` },
        { status: 404 },
      );
    return NextResponse.json(records);
  } catch (err) {
    return NextResponse.json(
      { message: "Something went wrong", err },
      { status: 500 },
    );
  }
}
