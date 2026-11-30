import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { listPeople, parsePersonInput, toPerson } from "@/lib/people";

// Visitor mode: anyone can read.
export async function GET() {
  return NextResponse.json(await listPeople());
}

// Admin mode: create.
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const data = parsePersonInput(await req.json());
    const row = await prisma.person.create({ data });
    revalidatePath("/people");
    return NextResponse.json(toPerson(row), { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
