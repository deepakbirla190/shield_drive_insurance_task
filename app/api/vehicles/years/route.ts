import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

// GET /api/vehicles/years
export async function GET() {
  try {
    const { rows } = await pool.query<{ year: number }>(
      "SELECT DISTINCT year FROM vehicles ORDER BY year DESC"
    );
    return NextResponse.json({ years: rows.map((r) => r.year) });
  } catch (err) {
    console.error("GET /api/vehicles/years failed:", err);
    return NextResponse.json(
      { error: "Could not load vehicle years. Please try again." },
      { status: 500 }
    );
  }
}
