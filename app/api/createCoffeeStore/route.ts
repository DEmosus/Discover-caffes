import { findRecordByFilter, getMinifiedRecords, table } from "@/lib/airtable";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { id, name, address, locality, imgUrl, voting } = await req.json();

    if (!id)
      return NextResponse.json({ message: "Id is missing" }, { status: 400 });

    const records = await findRecordByFilter(id);
    if (records.length > 0) return NextResponse.json(records);

    if (!name)
      return NextResponse.json({ message: "Name is missing" }, { status: 400 });

    const created = await table.create([
      { fields: { id, name, address, locality, voting: 0, imgUrl } },
    ]);

    return NextResponse.json(getMinifiedRecords(created));
  } catch (err) {
    return NextResponse.json(
      { message: "Error creating coffee store", err },
      { status: 500 },
    );
  }
}
