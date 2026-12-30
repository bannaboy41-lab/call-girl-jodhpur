
import { NextResponse } from "next/server";
import { timingSafeEqual, createHmac } from "crypto";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();

    const adminPassword = process.env.ADMIN_PASSWORD;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!adminPassword || !secret) {
      return NextResponse.json(
        { message: "Server configuration missing" },
        { status: 500 }
      );
    }

    const submitted = Buffer.from(String(password || ""));
    const expected = Buffer.from(adminPassword);

    const valid =
      submitted.length === expected.length &&
      timingSafeEqual(submitted, expected);

    if (!valid) {
      return NextResponse.json(
        { message: "Wrong password" },
        { status: 401 }
      );
    }

    const expires = Date.now() + 8 * 60 * 60 * 1000;

    const signature = createHmac("sha256", secret)
      .update(`admin:${expires}`)
      .digest("hex");

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set(
      "admin_session",
      `${expires}.${signature}`,
      {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 28800,
      }
    );

    return response;
  } catch {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
