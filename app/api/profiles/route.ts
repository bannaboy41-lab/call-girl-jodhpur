import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "profiles.json");

type Profile = {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  price: number;
};

async function authorized(request: NextRequest) {
  const session = request.cookies.get("admin_session")?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!session || !secret) return false;

  const [expires, signature] = session.split(".");
  const expiry = Number(expires);

  if (!expiry || expiry < Date.now() || !signature) return false;

  const expected = createHmac("sha256", secret)
    .update(`admin:${expires}`)
    .digest("hex");

  const actualBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");

  return (
    actualBuffer.length === expectedBuffer.length &&
    timingSafeEqual(actualBuffer, expectedBuffer)
  );
}

async function getProfiles(): Promise<Profile[]> {
  await mkdir(dataDir, { recursive: true });

  try {
    const profiles = JSON.parse(await readFile(dataFile, "utf8"));
    return profiles.map((profile: Partial<Profile>) => ({
      ...profile,
      price: Number(profile.price || 0),
    }));
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw error;

    await writeFile(dataFile, "[]", "utf8");
    return [];
  }
}

export async function GET() {
  return NextResponse.json({ profiles: await getProfiles() });
}

export async function POST(request: NextRequest) {
  if (!(await authorized(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const profile = await request.json();

  if (!profile.name?.trim()) {
    return NextResponse.json({ message: "Name is required" }, { status: 400 });
  }

  const profiles = await getProfiles();

  profiles.push({
    id: String(profile.id || crypto.randomUUID()),
    name: String(profile.name).trim(),
    location: String(profile.location || ""),
    description: String(profile.description || ""),
    image: String(profile.image || ""),
    price: Math.max(0, Number(profile.price || 0)),
  });

  await writeFile(dataFile, JSON.stringify(profiles, null, 2));

  return NextResponse.json({ success: true });
}

export async function PUT(request: NextRequest) {
  if (!(await authorized(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const profile = await request.json();
  const profiles = await getProfiles();
  const index = profiles.findIndex((item) => item.id === profile.id);

  if (index === -1) {
    return NextResponse.json({ message: "Listing not found" }, { status: 404 });
  }

  profiles[index] = {
    ...profiles[index],
    name: String(profile.name || "").trim(),
    location: String(profile.location || ""),
    description: String(profile.description || ""),
    image: String(profile.image || ""),
    price: Math.max(0, Number(profile.price || 0)),
  };

  await writeFile(dataFile, JSON.stringify(profiles, null, 2));

  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await authorized(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  const profiles = await getProfiles();
  const updated = profiles.filter((item) => item.id !== id);

  await writeFile(dataFile, JSON.stringify(updated, null, 2));

  return NextResponse.json({ success: true });
}