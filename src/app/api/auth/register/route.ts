import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, role = "PATIENT" } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
    }

    // Verify if user exists
    const existing = await db.user.findUnique({
      where: { email }
    });

    if (existing) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    const hashedPassword = await hashPassword(password);

    // Create transaction to ensure User and Patient/Doctor link exists if relevant
    const user = await db.user.create({
      data: {
        name,
        email,
        passwordHash: hashedPassword,
        role: role as any,
      }
    });

    // Automatically create secondary Profile if Patient
    if (role === "PATIENT") {
      await db.patient.create({
        data: {
          userId: user.id,
          name: user.name,
          email: user.email,
          phone: "Not Provided",
          dateOfBirth: new Date(1990, 0, 1), // Default placeholder
          gender: "Not Specified"
        }
      });
    }

    return NextResponse.json({ 
      message: "Registration Successful", 
      userId: user.id 
    }, { status: 201 });

  } catch (error: any) {
    console.error("Registration Error:", error);
    return NextResponse.json({ error: "Database failure. Ensure migrations are run." }, { status: 500 });
  }
}
