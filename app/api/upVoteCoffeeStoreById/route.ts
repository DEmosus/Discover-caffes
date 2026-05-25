import { findRecordByFilter, getMinifiedRecords, table } from "@/lib/airtable";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id)
      return NextResponse.json({ message: "Id is missing" }, { status: 400 });

    const records = await findRecordByFilter(id);
    if (records.length === 0)
      return NextResponse.json(
        { message: "Store not found", id },
        { status: 404 },
      );

    const record = records[0];
    const updated = await table.update([
      {
        id: record.recordId,
        fields: { voting: (record.voting ?? 0) + 1 },
      },
    ]);

    return NextResponse.json(getMinifiedRecords(updated));
  } catch (err) {
    return NextResponse.json(
      { message: "Error upvoting coffee store", err },
      { status: 500 },
    );
  }
}
