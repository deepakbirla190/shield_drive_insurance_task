import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { leadSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors },
      { status: 422 },
    );
  }

  const {
    firstName,
    lastName,
    email,
    phone,
    zipCode,
    carYear,
    carMake,
    carModel,
  } = parsed.data;

  try {
    const { rows: validCombo } = await pool.query(
      "SELECT 1 FROM vehicles WHERE year = $1 AND make = $2 AND model = $3 LIMIT 1",
      [carYear, carMake, carModel],
    );
    if (validCombo.length === 0) {
      return NextResponse.json(
        {
          error: "Validation failed.",
          fieldErrors: {
            carModel: ["That year/make/model combination is not recognized."],
          },
        },
        { status: 422 },
      );
    }
    const { rows: existingLead } = await pool.query(
      `SELECT id
   FROM leads
   WHERE LOWER(email) = LOWER($1)
   LIMIT 1`,
      [email],
    );

    if (existingLead.length > 0) {
      return NextResponse.json(
        {
          error: "You have already submitted a quote request.",
          fieldErrors: {
            email: ["You have already submitted a quote request."],
          },
        },
        { status: 409 },
      );
    }
    const { rows } = await pool.query(
      `INSERT INTO leads (first_name, last_name, email, phone, zip_code, car_year, car_make, car_model)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, created_at`,
      [firstName, lastName, email, phone, zipCode, carYear, carMake, carModel],
    );

    return NextResponse.json(
      { id: rows[0].id, createdAt: rows[0].created_at },
      { status: 201 },
    );
  } catch (err) {
    console.error("POST /api/leads failed:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong saving your quote request. Please try again.",
      },
      { status: 500 },
    );
  }
}
