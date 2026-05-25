import { fetchCoffeeStores } from "@/lib/coffee-store";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const latLong = searchParams.get("latLong") ?? undefined;
  const limit = Number(searchParams.get("limit") ?? 6);

  try {
    const stores = await fetchCoffeeStores(latLong, limit);
    return NextResponse.json(stores);
  } catch (err) {
    return NextResponse.json(
      { message: "Something went wrong", err },
      { status: 500 },
    );
  }
}
