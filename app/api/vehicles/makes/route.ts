import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

// GET /api/vehicles/makes?year=2022
export async function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year");
  const year = Number(yearParam);

  if (!yearParam || !Number.isInteger(year)) {
    return NextResponse.json({ error: "A valid integer 'year' query param is required." }, { status: 400 });
  }

  try {
    const { rows } = await pool.query<{ make: string }>(
      "SELECT DISTINCT make FROM vehicles WHERE year = $1 ORDER BY make ASC",
      [year]
    );
    return NextResponse.json({ makes: rows.map((r) => r.make) });
  } catch (err) {
    console.error("GET /api/vehicles/makes failed:", err);
    return NextResponse.json(
      { error: "Could not load vehicle makes. Please try again." },
      { status: 500 }
    );
  }
}
