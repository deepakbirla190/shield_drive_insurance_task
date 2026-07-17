import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

// GET /api/vehicles/models?year=2022&make=Toyota
export async function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year");
  const make = request.nextUrl.searchParams.get("make");
  const year = Number(yearParam);

  if (!yearParam || !Number.isInteger(year)) {
    return NextResponse.json({ error: "A valid integer 'year' query param is required." }, { status: 400 });
  }
  if (!make) {
    return NextResponse.json({ error: "A 'make' query param is required." }, { status: 400 });
  }

  try {
    const { rows } = await pool.query<{ model: string }>(
      "SELECT DISTINCT model FROM vehicles WHERE year = $1 AND make = $2 ORDER BY model ASC",
      [year, make]
    );
    return NextResponse.json({ models: rows.map((r) => r.model) });
  } catch (err) {
    console.error("GET /api/vehicles/models failed:", err);
    return NextResponse.json(
      { error: "Could not load vehicle models. Please try again." },
      { status: 500 }
    );
  }
}
