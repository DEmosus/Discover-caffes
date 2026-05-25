import { NextRequest, NextResponse } from "next/server";
import { fetchCoffeeStoreById } from "@/lib/coffee-store";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ message: "Id is missing" }, { status: 400 });

  try {
    const details = await fetchCoffeeStoreById(id);
    if (!details) return NextResponse.json({ message: "Not found" }, { status: 404 });
    return NextResponse.json(details);
  } catch (err) {
    return NextResponse.json({ message: "Something went wrong", err }, { status: 500 });
  }
}
